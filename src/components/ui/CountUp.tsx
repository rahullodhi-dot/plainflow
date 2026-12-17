"use client";

import { useEffect, useRef } from "react";

import { clamp01, easeOutCubic } from "@/lib/animation";

const COUNT_DURATION_MS = 1400;

interface CountUpProps {
  value: number;
}

/**
 * Counts a whole number up from zero once, when the page opens.
 * Used for the figures in the case studies hero. The real value is in the HTML from the
 * start, so search engines and visitors with reduced motion always see the final number.
 */
export function CountUp({ value }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let startTime: number | null = null;
    const tick = (now: number) => {
      startTime ??= now;
      const progress = clamp01((now - startTime) / COUNT_DURATION_MS);
      element.textContent = String(Math.round(value * easeOutCubic(progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      element.textContent = String(value);
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
