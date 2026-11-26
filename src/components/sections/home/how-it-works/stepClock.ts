"use client";

import { createContext, useContext, useEffect, useRef } from "react";

/**
 * Shared timer for one step of the How it works panel.
 *
 * Most of the panel animates with CSS. A few parts need live values every frame (wobbling
 * lines and counting numbers). Those subscribe to this clock and write to the DOM
 * themselves, so React never re-renders while a step plays.
 */
export interface StepClock {
  /** Seconds since the current step started. */
  getElapsed: () => number;
  /** Called with the elapsed time on every tick, and once straight away. Returns an unsubscribe function. */
  subscribe: (listener: (elapsed: number) => void) => () => void;
}

export const StepClockContext = createContext<StepClock | null>(null);

export function useStepClock(): StepClock {
  const clock = useContext(StepClockContext);
  if (!clock) throw new Error("useStepClock must be used inside a StepClockContext provider");
  return clock;
}

/**
 * Runs `listener` on every clock tick while the component is mounted.
 * The latest listener is always used, so it may read fresh props without resubscribing.
 */
export function useClockTick(listener: (elapsed: number) => void) {
  const clock = useStepClock();
  const latest = useRef(listener);

  useEffect(() => {
    latest.current = listener;
  });

  useEffect(() => clock.subscribe((elapsed) => latest.current(elapsed)), [clock]);
}

interface ClockController extends StepClock {
  /** Moves the clock to a time and tells every listener. */
  set: (elapsed: number) => void;
}

/** Creates a clock whose time is pushed in from outside (the panel's animation loop). */
export function createStepClock(): ClockController {
  let elapsed = 0;
  const listeners = new Set<(elapsed: number) => void>();

  return {
    getElapsed: () => elapsed,
    subscribe(listener) {
      listeners.add(listener);
      listener(elapsed);
      return () => listeners.delete(listener);
    },
    set(next) {
      elapsed = next;
      listeners.forEach((listener) => listener(elapsed));
    },
  };
}
