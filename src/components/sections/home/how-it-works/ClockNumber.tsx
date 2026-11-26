"use client";

import { useRef } from "react";

import { easeOutCubic } from "@/lib/animation";

import { useClockTick, useStepClock } from "./stepClock";

interface ClockNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  /** Second of the step at which counting starts. */
  start: number;
  /** How long the count takes, in seconds. */
  duration: number;
  className?: string;
}

/**
 * A number that counts up from zero in step with the panel's clock, so it pauses and
 * restarts together with the CSS animations around it. The digits are written straight
 * into the text node on each tick; React renders this component only once per step.
 */
export function ClockNumber({ value, prefix = "", suffix = "", decimals = 1, start, duration, className }: ClockNumberProps) {
  const clock = useStepClock();
  const ref = useRef<HTMLSpanElement>(null);

  const format = (elapsed: number) =>
    `${prefix}${(value * easeOutCubic((elapsed - start) / duration)).toFixed(decimals)}${suffix}`;

  useClockTick((elapsed) => {
    const text = ref.current?.firstChild;
    const next = format(elapsed);
    if (text && text.nodeValue !== next) text.nodeValue = next;
  });

  return (
    <span ref={ref} className={className}>
      {format(clock.getElapsed())}
    </span>
  );
}
