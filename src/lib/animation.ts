/*
  Small maths helpers for hand-written animations.
  Every easing function takes a progress value and returns a value between 0 and 1.
*/

/** Keeps a number between 0 and 1. */
export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** Fast start, gentle stop. */
export function easeOutCubic(value: number): number {
  return 1 - Math.pow(1 - clamp01(value), 3);
}

/** Gentle start and gentle stop. */
export function easeInOutCubic(value: number): number {
  const x = clamp01(value);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/** An even softer S-curve than easeInOutCubic (Ken Perlin's smootherstep). */
export function smootherStep(value: number): number {
  const x = clamp01(value);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

/**
 * A slow organic wiggle for animated lines: two sine waves with different speeds.
 * `f` is the position along the line (0 to 1); the wiggle fades to zero at both ends so
 * lines stay pinned to what they connect. `seed` gives each line its own shape.
 */
export function organicWobble(f: number, seed: number, scale: number, time: number): number {
  const amplitude = 16 + ((seed * 37) % 11) * 3.4;
  const freqA = 1.0 + ((seed * 13) % 7) * 0.2;
  const freqB = 2.1 + ((seed * 5) % 4) * 0.45;
  const speed = 0.32 + ((seed * 3) % 5) * 0.05;
  const wave =
    Math.sin(2 * Math.PI * freqA * f + seed * 1.7 + time * speed) +
    0.45 * Math.sin(2 * Math.PI * freqB * f + seed * 0.9 - time * speed * 1.25);
  return ((scale * amplitude * wave) / 1.45) * Math.pow(Math.sin(Math.PI * f), 0.85);
}

/** Converts design pixels to rem, so values scale with the page like Tailwind classes do. */
export function rem(px: number): string {
  return `${(px / 16).toFixed(4)}rem`;
}

/** Blends two #RRGGBB colours. amount 0 returns `from`, 1 returns `to`. */
export function mixColor(from: string, to: string, amount: number): string {
  const parse = (hex: string) => [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  const a = parse(from);
  const b = parse(to);
  const mixed = a.map((channel, i) => Math.round(channel + (b[i] - channel) * amount));
  return `rgb(${mixed.join(",")})`;
}
