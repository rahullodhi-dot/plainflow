"use client";

import { useEffect, useState } from "react";

interface CountUpProps {
  value: number;
  /** Wait before counting starts, in milliseconds. */
  delay?: number;
  /** Length of the count, in milliseconds. */
  duration?: number;
  className?: string;
}

/**
 * A whole number that counts up from zero.
 * Screen readers and search engines always get the real value from the hidden text;
 * the animated digits are hidden from assistive technology.
 */
export function CountUp({ value, delay = 0, duration = 1600, className }: CountUpProps) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }

    const startedAt = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, Math.max(0, (now - startedAt - delay) / duration));
      // Ease out quart: quick at first, slowing down as it reaches the value
      const eased = 1 - Math.pow(1 - progress, 4);
      setShown(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });

    return () => cancelAnimationFrame(frame);
  }, [value, delay, duration]);

  return (
    <span className={className}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
