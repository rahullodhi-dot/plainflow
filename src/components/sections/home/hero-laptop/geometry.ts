import { clamp01, easeOutCubic, mixColor, smootherStep } from "@/lib/animation";

/*
  Layout of the laptop diagram in the prototype's design space (1440 x 520).
  The SVG uses these numbers directly through its viewBox; HTML parts convert them with rem().
*/
export const CANVAS = { width: 1440, height: 520 } as const;

export const CHIP = {
  width: 236,
  height: 58,
  leftX: 80,
  rightX: 1124,
  /** Vertical distance between two chips. */
  pitch: 86,
} as const;

/** The laptop screen, after the laptop is scaled to 90% around its base. */
const SCREEN = { y: 30, height: 362 } as const;
const LAPTOP_SCALE = 0.9;
const LAPTOP_ORIGIN_Y = 485;

/** Height where all lines meet the laptop, the middle of the scaled screen. */
export const JUNCTION_Y = LAPTOP_ORIGIN_Y - (LAPTOP_ORIGIN_Y - (SCREEN.y + SCREEN.height / 2)) * LAPTOP_SCALE;

/** Vertical centre of chip row `index` (0 to 3), spread evenly around the junction. */
export function rowCenterY(index: number, count: number): number {
  return JUNCTION_Y + (index - (count - 1) / 2) * CHIP.pitch;
}

/** How brightly outcome chip `index` is lit, 0 to 1, as progress passes its threshold. */
export function outcomeLitLevel(progress: number, index: number): number {
  return clamp01((progress - (0.55 + 0.1 * index)) / 0.12);
}

/** How untangled the right side is, 0 (messy) to 1 (four parallel red lines). */
export function untangleLevel(progress: number): number {
  return smootherStep((progress - 0.04) / 0.78);
}

// Horizontal stops: left chips, left screen edge, right screen edge, right chips
const X = {
  leftStart: CHIP.leftX + CHIP.width + 4,
  leftEnd: 470,
  rightStart: 970,
  rightEnd: CHIP.rightX - 4,
} as const;

const LINE_COLORS = ["#2F4FD0", "#4E9FD8", "#4E9FD8", "#4E9FD8", "#5B6472", "#6B7385"];
const RED = "#AE1015";

const LINES_PER_SOURCE = 2;
// Row each right-hand line heads to while tangled, so the lines cross over each other
const TANGLED_TARGET = [2, 0, 3, 1];
const GHOST_TARGET = [1, 3, 0, 2];

/** Points sampled along each line. More points give smoother curves. */
const SAMPLES = 48;

/*
  Values that depend only on the position along a line (f from 0 to 1), never on time.
  They are worked out once when this file loads instead of for every point of every frame.
*/
const POSITION = Array.from({ length: SAMPLES + 1 }, (_, s) => s / SAMPLES);
/** Wobble strength along a line: zero at both ends, so lines stay pinned to chip and screen. */
const WOBBLE_ENVELOPE = POSITION.map((f) => Math.pow(Math.sin(Math.PI * f), 0.85));
/** S-curve used to move a line from its start height to its end height. */
const EASE_ALONG = POSITION.map((f) => smootherStep(f));
/** Untangled right-hand lines stay level for the first 30%, then curve to their row. */
const EASE_LATE = POSITION.map((f) => smootherStep((f - 0.3) / 0.7));
const LEFT_X = POSITION.map((f) => X.leftStart + (X.leftEnd - X.leftStart) * f);
const RIGHT_X = POSITION.map((f) => X.rightStart + (X.rightEnd - X.rightStart) * f);

/**
 * A slow organic wiggle added on top of a curve: two sine waves with different speeds.
 * `seed` gives every line its own shape. The per-seed numbers are fixed, so they are
 * prepared once and the per-frame work is just two sines per point.
 */
function createWobble(seed: number) {
  const amplitude = 16 + ((seed * 37) % 11) * 3.4;
  const freqA = 2 * Math.PI * (1.0 + ((seed * 13) % 7) * 0.2);
  const freqB = 2 * Math.PI * (2.1 + ((seed * 5) % 4) * 0.45);
  const speed = 0.32 + ((seed * 3) % 5) * 0.05;

  return (sample: number, scale: number, time: number) => {
    const f = POSITION[sample];
    const wave = Math.sin(freqA * f + seed * 1.7 + time * speed) + 0.45 * Math.sin(freqB * f + seed * 0.9 - time * speed * 1.25);
    return ((scale * amplitude * wave) / 1.45) * WOBBLE_ENVELOPE[sample];
  };
}

/** Turns sampled heights into an SVG path. */
function toPath(xs: number[], ys: Float64Array): string {
  let d = `M${xs[0].toFixed(1)} ${ys[0].toFixed(1)}`;
  for (let s = 1; s <= SAMPLES; s++) d += ` L${xs[s].toFixed(1)} ${ys[s].toFixed(1)}`;
  return d;
}

/** Position at fraction `f` along a sampled line, used to move dots along it. */
function pointAlong(xs: number[], ys: Float64Array, f: number): [number, number] {
  const exact = f * SAMPLES;
  const i = Math.min(SAMPLES - 1, Math.floor(exact));
  const rest = exact - i;
  return [xs[i] + (xs[i + 1] - xs[i]) * rest, ys[i] + (ys[i + 1] - ys[i]) * rest];
}

export interface FlowLine {
  d: string;
  color: string;
  width: number;
  opacity: number;
  /** 0 hides the line, 1 shows it fully drawn. */
  drawn: number;
}

export interface FlowDot {
  x: number;
  y: number;
  radius: number;
  color: string;
  opacity: number;
}

export interface SceneFrame {
  time: number;
  progress: number;
  hover: number[];
  reducedMotion: boolean;
}

/**
 * Creates the line diagram for a given number of sources and outcomes.
 *
 * build(frame) returns every line and dot for that moment. The same arrays and objects are
 * reused and updated in place on every call, so a running animation creates almost no garbage.
 * The number of lines and dots never changes, which lets the SVG be created once.
 *
 * Work that would give the same result as last time is skipped:
 * - Once the right side is fully untangled its lines are straight and still, so their
 *   shape is kept from the previous frame instead of being recalculated.
 * - The faint tangled copies on the right are skipped once they have faded out.
 * - Travelling dots are not positioned while they are still hidden.
 */
export function createFlowScene(sourceCount: number, outcomeCount: number) {
  const lines: FlowLine[] = [];
  const dots: FlowDot[] = [];
  const newLine = (color: string): FlowLine => ({ d: "", color, width: 0, opacity: 0, drawn: 0 });
  const newDot = (x: number, y: number, radius: number, color: string): FlowDot => ({ x, y, radius, color, opacity: 0 });

  // Left side: two lines per source
  const left = Array.from({ length: sourceCount * LINES_PER_SOURCE }, (_, k) => {
    const total = sourceCount * LINES_PER_SOURCE;
    const source = Math.floor(k / LINES_PER_SOURCE);
    const lane = k % LINES_PER_SOURCE;
    const startY = rowCenterY(source, sourceCount) + (lane - (LINES_PER_SOURCE - 1) / 2) * 7;
    // Lines arrive at the screen in a shuffled order, which makes them cross
    const endY = JUNCTION_Y + ((((k * 5 + 2) % total) + 0.5) / total - 0.5) * 30;
    const color = LINE_COLORS[k % LINE_COLORS.length];

    const line = newLine(color);
    const startDot = newDot(X.leftStart, startY, 2.8, color);
    const traveller = newDot(X.leftStart, startY, 2.6, color);
    lines.push(line);
    dots.push(startDot, traveller);

    return { k, source, startY, endY, ys: new Float64Array(SAMPLES + 1), wobble: createWobble(k), line, startDot, traveller };
  });

  // Right side: per outcome, a faint tangled ghost line and the main line
  const right = Array.from({ length: outcomeCount }, (_, j) => {
    const startY = JUNCTION_Y + (j - (outcomeCount - 1) / 2) * 16;
    const ghost = newLine(LINE_COLORS[(j * 2 + 4) % LINE_COLORS.length]);
    const main = newLine(LINE_COLORS[(j + 2) % LINE_COLORS.length]);
    const endDot = newDot(X.rightEnd, startY, 3.6, RED);
    const travellers = [newDot(X.rightEnd, startY, 2.6, main.color), newDot(X.rightEnd, startY, 2.6, main.color)];
    lines.push(ghost, main);
    dots.push(endDot, ...travellers);

    return {
      j,
      startY,
      ghostEndY: rowCenterY(GHOST_TARGET[j % 4], outcomeCount),
      crossedY: rowCenterY(TANGLED_TARGET[j % 4], outcomeCount),
      ownY: rowCenterY(j, outcomeCount),
      ghostYs: new Float64Array(SAMPLES + 1),
      mainYs: new Float64Array(SAMPLES + 1),
      ghostWobble: createWobble(40 + j * 3),
      mainWobble: createWobble(20 + j * 3),
      // Untangle level the cached still shape was built for; NaN means nothing cached yet
      stillShapeFor: Number.NaN,
      ghost,
      main,
      endDot,
      travellers,
    };
  });

  function build({ time, progress, hover, reducedMotion }: SceneFrame) {
    const anyHover = Math.max(0, ...hover);

    for (const item of left) {
      const hovered = hover[item.source] ?? 0;

      for (let s = 0; s <= SAMPLES; s++) {
        item.ys[s] = item.startY + (item.endY - item.startY) * EASE_ALONG[s] + item.wobble(s, 0.95, time);
      }

      const drawn = reducedMotion ? 1 : easeOutCubic((time - (1.3 + 0.06 * item.k)) / 1.1);
      // A hovered source stands out and the others dim
      const opacity = (0.88 + 0.12 * hovered) * (1 - 0.6 * anyHover * (1 - hovered));

      Object.assign(item.line, { d: toPath(LEFT_X, item.ys), width: 1.7 + 1.3 * hovered, opacity, drawn });
      item.startDot.opacity = Math.min(1, drawn * 5) * (0.5 + 0.5 * hovered);

      // A dot travels along the line once it has finished drawing
      const showTraveller = drawn >= 1 && !reducedMotion;
      if (showTraveller) {
        [item.traveller.x, item.traveller.y] = pointAlong(LEFT_X, item.ys, (time * 0.055 + item.k * 0.19) % 1);
      }
      item.traveller.opacity = showTraveller ? 0.95 * opacity : 0;
    }

    const untangled = untangleLevel(progress);
    const mainWobbleStrength = Math.pow(1 - untangled, 1.3);
    const ghostOpacity = 0.5 * (1 - smootherStep(untangled * 1.15));

    for (const item of right) {
      const drawn = reducedMotion ? 1 : easeOutCubic((time - (1.9 + 0.08 * item.j)) / 1.2);

      // Faint tangled line that fades away as things untangle; skipped once invisible
      if (ghostOpacity > 0.0005 || !item.ghost.d) {
        for (let s = 0; s <= SAMPLES; s++) {
          item.ghostYs[s] =
            item.startY + 5 + (item.ghostEndY - item.startY - 5) * EASE_ALONG[s] + item.ghostWobble(s, 1.15 * (1 - 0.4 * untangled), time);
        }
        item.ghost.d = toPath(RIGHT_X, item.ghostYs);
      }
      Object.assign(item.ghost, { width: 1.6, opacity: ghostOpacity, drawn });

      // Main line: its end slides from the crossed row to its own row
      const endY = item.crossedY + (item.ownY - item.crossedY) * untangled;
      const isStill = mainWobbleStrength === 0;
      if (!isStill || item.stillShapeFor !== untangled) {
        for (let s = 0; s <= SAMPLES; s++) {
          const shape = (1 - untangled) * EASE_ALONG[s] + untangled * EASE_LATE[s];
          const wiggle = isStill ? 0 : item.mainWobble(s, 1.1, time) * mainWobbleStrength;
          item.mainYs[s] = item.startY + (endY - item.startY) * shape + wiggle;
        }
        item.main.d = toPath(RIGHT_X, item.mainYs);
        item.stillShapeFor = isStill ? untangled : Number.NaN;
      }

      const opacity = Math.min(1, 0.38 + 0.62 * clamp01(0.6 * untangled + 0.9 * outcomeLitLevel(progress, item.j)));
      const color = mixColor(LINE_COLORS[(item.j + 2) % LINE_COLORS.length], RED, untangled);
      Object.assign(item.main, { color, width: 1.4 + 1.1 * untangled, opacity, drawn });

      item.endDot.y = endY;
      item.endDot.opacity = smootherStep((untangled - 0.5) / 0.4) * drawn;

      // Two dots travel along the main line once it has finished drawing
      const showTravellers = drawn >= 1 && !reducedMotion;
      item.travellers.forEach((dot, index) => {
        if (showTravellers) {
          [dot.x, dot.y] = pointAlong(RIGHT_X, item.mainYs, (time * 0.07 + item.j * 0.25 + index * 0.5) % 1);
          dot.color = color;
        }
        dot.opacity = showTravellers ? 0.95 * opacity : 0;
      });
    }

    return { lines, dots };
  }

  return { build };
}
