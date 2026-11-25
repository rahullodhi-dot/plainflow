"use client";

import { useEffect, useRef } from "react";

/*
  Wave geometry, in the prototype's 1440 x 900 design space.
  34 dotted curves start spread out on the left edge, pinch together at the
  centre point (720, ~555) where the laptop sits, then fan out again to the right.
  Each value pair is [first line, last line]; the lines in between are evenly spaced.
*/
const LINE_COUNT = 34;

const LEFT_CURVE = {
  startY: [190, 1050],
  control1Y: [160, 1080],
  control2Y: [536, 584],
  endY: [554, 566],
} as const;

const RIGHT_CURVE = {
  control1Y: [530, 590],
  control2Y: [240, 960],
  endY: [200, 1000],
} as const;

/** Linear interpolation between a [first, last] pair for line number `index`. */
function spread([first, last]: readonly [number, number], index: number): number {
  return first + ((last - first) * index) / (LINE_COUNT - 1);
}

const round = (value: number) => Math.round(value);
const oneDecimal = (value: number) => Number(value.toFixed(1));

// Built once when the module loads, not on every render
const leftPaths = Array.from({ length: LINE_COUNT }, (_, i) => {
  const end = oneDecimal(spread(LEFT_CURVE.endY, i));
  return `M-20 ${round(spread(LEFT_CURVE.startY, i))} C 200 ${round(spread(LEFT_CURVE.control1Y, i))}, 430 ${round(spread(LEFT_CURVE.control2Y, i))}, 720 ${end}`;
});

const rightPaths = Array.from({ length: LINE_COUNT }, (_, i) => {
  const start = oneDecimal(spread(LEFT_CURVE.endY, i));
  return `M720 ${start} C 1000 ${round(spread(RIGHT_CURVE.control1Y, i))}, 1200 ${round(spread(RIGHT_CURVE.control2Y, i))}, 1460 ${round(spread(RIGHT_CURVE.endY, i))}`;
});

/*
  How far each layer drifts when the pointer is at the edge of the hero.
  The left and right halves move in opposite directions for a subtle depth effect.
*/
const PARALLAX = {
  whole: { x: 10, y: 8 },
  left: { x: 14, y: 12 },
  right: { x: -8, y: -6 },
} as const;

// Fraction of the remaining distance covered each frame, gives the smooth trailing feel
const EASING = 0.06;

/*
  Dot drift: every dot slides 54 units along its line every 6 seconds, then the pattern
  repeats seamlessly (54 is ten dash cycles of 1.2 + 4.2).
  The offset is updated 20 times a second. The dots move under half a pixel per update,
  so it looks identical to 60 updates a second at a third of the work.
*/
const FLOW_DISTANCE = 54;
const FLOW_DURATION_MS = 6000;
const FLOW_INTERVAL_MS = 50;

/**
 * Decorative dotted wave lines behind the desktop hero.
 * The lines follow the pointer slightly. Transforms are written straight to the DOM
 * inside requestAnimationFrame, so moving the mouse never re-renders React.
 */
export function HeroWaves() {
  const layerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const leftRef = useRef<SVGGElement>(null);
  const rightRef = useRef<SVGGElement>(null);
  const flowRef = useRef<SVGGElement>(null);

  /*
    Dot drift. The offset is written once, on the group that holds all 68 lines; the lines
    inherit it. A CSS animation on every path would make the browser recheck the styles of
    all 68 paths on every frame, even between visible changes.
    The loop only runs while the hero is on screen.
  */
  useEffect(() => {
    const layer = layerRef.current;
    const flow = flowRef.current;
    if (!layer || !flow) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const startedAt = performance.now();
    let lastUpdateAt = 0;
    let frame = 0;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - lastUpdateAt < FLOW_INTERVAL_MS) return;
      lastUpdateAt = now;
      const offset = -(((now - startedAt) % FLOW_DURATION_MS) / FLOW_DURATION_MS) * FLOW_DISTANCE;
      flow.style.strokeDashoffset = offset.toFixed(2);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = entry.isIntersecting ? requestAnimationFrame(tick) : 0;
    });
    observer.observe(layer);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Pointer position from -1 to 1 on each axis, plus where it is heading
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let frame = 0;

    const applyTransforms = () => {
      const { x, y } = pointer;
      // The outer SVG lives in HTML space, so it moves in rem to follow the page scale.
      // The groups live inside the SVG viewBox, where px already scales with the drawing.
      if (svgRef.current) {
        svgRef.current.style.transform = `translate(${((x * PARALLAX.whole.x) / 16).toFixed(3)}rem, ${((y * PARALLAX.whole.y) / 16).toFixed(3)}rem)`;
      }
      if (leftRef.current) {
        leftRef.current.style.transform = `translate(${(x * PARALLAX.left.x).toFixed(1)}px, ${(y * PARALLAX.left.y).toFixed(1)}px)`;
      }
      if (rightRef.current) {
        rightRef.current.style.transform = `translate(${(x * PARALLAX.right.x).toFixed(1)}px, ${(y * PARALLAX.right.y).toFixed(1)}px)`;
      }
    };

    const tick = () => {
      const dx = pointer.targetX - pointer.x;
      const dy = pointer.targetY - pointer.y;

      // Stop the loop once the lines have settled, so an idle page costs nothing
      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
        frame = 0;
        return;
      }

      pointer.x += dx * EASING;
      pointer.y += dy * EASING;
      applyTransforms();
      frame = requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const layer = layerRef.current;
      if (!layer) return;

      const rect = layer.getBoundingClientRect();
      const isInside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      // Outside the hero the lines drift back to their resting position
      pointer.targetX = isInside ? ((event.clientX - rect.left) / rect.width - 0.5) * 2 : 0;
      pointer.targetY = isInside ? ((event.clientY - rect.top) / rect.height - 0.5) * 2 : 0;

      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={
        // Same box as the prototype hero (1440 x 900), starting behind the 72px header.
        // contain-paint keeps repaints of the lines inside this box, away from the text and laptop.
        "pointer-events-none absolute inset-x-0 -top-18 hidden h-[56.25rem] overflow-hidden contain-paint lg:block " +
        // Lines fade out towards the bottom of the hero
        "mask-[linear-gradient(180deg,#000_0,#000_76%,rgba(0,0,0,0.08)_88%,rgba(0,0,0,0.08)_100%)]"
      }
    >
      {/*
        Second mask fades the lines out at the left and right edges.
        On short screens the lines squash vertically with the hero (--hero-fit),
        anchored at the top of the hero, 72px into this layer.
      */}
      <div className="absolute inset-0 origin-[50%_4.5rem] scale-y-(--hero-fit) mask-[linear-gradient(90deg,transparent_0,#000_10%,#000_90%,transparent_100%)]">
        <svg
          ref={svgRef}
          viewBox="0 0 1440 900"
          fill="none"
          overflow="visible"
          className="absolute inset-0 size-full will-change-transform"
        >
          <defs>
            {/* Blue on the left turning into brand red on the right */}
            <linearGradient id="hero-wave-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
              <stop offset="0" stopColor="#A9CBEA" stopOpacity="0.32" />
              <stop offset="0.25" stopColor="#4E9FD8" stopOpacity="0.5" />
              <stop offset="0.44" stopColor="#4E9FD8" stopOpacity="0.6" />
              <stop offset="0.5" stopColor="#8B000D" stopOpacity="0.65" />
              <stop offset="0.65" stopColor="#8B000D" stopOpacity="0.5" />
              <stop offset="1" stopColor="#8B000D" stopOpacity="0.26" />
            </linearGradient>
          </defs>

          <g
            ref={flowRef}
            stroke="url(#hero-wave-gradient)"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeDasharray="1.2 4.2"
          >
            <g ref={leftRef}>
              {leftPaths.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <g ref={rightRef}>
              {rightPaths.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
