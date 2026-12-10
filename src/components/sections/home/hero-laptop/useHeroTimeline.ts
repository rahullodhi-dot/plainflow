"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

import { clamp01, easeInOutCubic } from "@/lib/animation";

import { heroScrollProgress } from "./scrollProgress";

/** One snapshot of the hero animation. */
export interface HeroFrame {
  /** Seconds since the hero appeared. Drives entrances and the wobbling lines. */
  time: number;
  /** 0 to 1. How far the dashboard has reconciled and the lines have untangled. */
  progress: number;
  /** 0 to 1 for each data source chip, eased so hover highlights fade in and out. */
  hover: number[];
  /** True when the visitor prefers reduced motion; everything is shown finished and still. */
  reducedMotion: boolean;
}

// Auto play timings, in seconds
const AUTO_PLAY_DELAY = 1.4;
const AUTO_PLAY_DURATION = 2.2;
// Every chip and the screen have finished their entrance by 2.8s; after this React can rest
const ENTRANCE_DURATION = 3;
// Updating 30 times a second is smooth for this effect and halves the work
const FRAME_INTERVAL_MS = 32;
// Fraction of the remaining distance a hover highlight covers each frame
const HOVER_EASING = 0.2;
// Below this difference a hover fade counts as finished
const HOVER_SETTLED = 0.001;
// With reduced motion everything is shown in its finished state
const SETTLED_TIME = 99;

interface UseHeroTimelineOptions {
  /** Number of data source chips that can be hovered. */
  sourceCount: number;
  /**
   * Optional 0 to 100 progress from outside, for example from the scroll zoom.
   * When it is not given, progress plays automatically shortly after load.
   */
  progress?: number;
  /** The laptop wrapper. The loop pauses while it is off screen. */
  containerRef: RefObject<HTMLElement | null>;
  /** Called on every frame with the live values. Used to redraw the lines outside React. */
  onFrame?: (frame: HeroFrame) => void;
}

/**
 * Runs the hero clock with requestAnimationFrame.
 *
 * There are two outputs, on purpose:
 * - onFrame runs every frame (about 30 times a second) for the lines, which never stop moving.
 * - `frame`, the React state, only updates while something React draws is actually changing:
 *   the entrance, the dashboard progress or a hover fade. Once those settle, React stops
 *   rendering completely, even though the lines keep moving.
 */
export function useHeroTimeline({ sourceCount, progress, containerRef, onFrame }: UseHeroTimelineOptions) {
  const [frame, setFrame] = useState<HeroFrame>(() => createFrame(sourceCount));

  // Live values, updated every frame without causing a render
  const live = useRef<HeroFrame>(createFrame(sourceCount));
  const hoveredIndex = useRef(-1);
  const externalProgress = useRef(progress);
  const onFrameRef = useRef(onFrame);
  const wakeLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    externalProgress.current = progress;
    wakeLoopRef.current?.();
  }, [progress]);

  useEffect(() => {
    onFrameRef.current = onFrame;
  }, [onFrame]);

  useEffect(() => {
    const current = live.current;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.time = SETTLED_TIME;
      current.progress = 1;
      current.reducedMotion = true;
      onFrameRef.current?.(current);
      setFrame(snapshot(current));
      return;
    }

    const startedAt = performance.now();
    let lastFrameAt = 0;
    let renderedProgress = current.progress;
    let animationFrame = 0;
    let isVisible = false;

    const SETTLE_AFTER = AUTO_PLAY_DELAY + AUTO_PLAY_DURATION;

    const startLoop = () => {
      if (!isVisible || animationFrame) return;
      animationFrame = requestAnimationFrame(loop);
    };

    const loop = (now: number) => {
      animationFrame = 0;
      if (!isVisible) return;

      if (now - lastFrameAt < FRAME_INTERVAL_MS) {
        animationFrame = requestAnimationFrame(loop);
        return;
      }
      lastFrameAt = now;

      current.time = (now - startedAt) / 1000;

      const scrollProgress = externalProgress.current;
      // Automatic playback, pushed further along if the visitor scrolls into the zoom early
      current.progress =
        scrollProgress !== undefined && scrollProgress >= 0
          ? clamp01(scrollProgress / 100)
          : Math.max(
              easeInOutCubic((current.time - AUTO_PLAY_DELAY) / AUTO_PLAY_DURATION),
              heroScrollProgress.current,
            );

      // Ease each hover level towards its target, in place
      let isHoverFading = false;
      for (let index = 0; index < current.hover.length; index++) {
        const target = hoveredIndex.current === index ? 1 : 0;
        const level = current.hover[index];
        if (Math.abs(target - level) > HOVER_SETTLED) {
          current.hover[index] = level + (target - level) * HOVER_EASING;
          isHoverFading = true;
        }
      }

      // The lines are redrawn only while the timeline or hover interaction is active
      onFrameRef.current?.(current);

      // React only renders when something it draws has changed
      const isEntering = current.time < ENTRANCE_DURATION;
      const isProgressChanging = current.progress !== renderedProgress;
      if (isEntering || isProgressChanging || isHoverFading) {
        renderedProgress = current.progress;
        setFrame(snapshot(current));
      }

      // Stop scheduling frames once the entrance and auto-play settle and nothing is hovered,
      // letting the main thread go idle for Lighthouse/GTmetrix. Interaction wakes it again.
      const isSettled =
        current.time >= SETTLE_AFTER &&
        !isProgressChanging &&
        !isHoverFading &&
        hoveredIndex.current < 0 &&
        (current.progress >= 1 || (scrollProgress !== undefined && scrollProgress >= 0));

      if (!isSettled) {
        animationFrame = requestAnimationFrame(loop);
      }
    };

    wakeLoopRef.current = startLoop;

    /*
      The loop only runs while the laptop is on screen and active. Stopping it completely
      (instead of skipping frames) lets the browser reach a true CPU idle state.
    */
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      if (isVisible) startLoop();
    });
    if (containerRef.current) observer.observe(containerRef.current);

    window.addEventListener("scroll", startLoop, { passive: true });

    return () => {
      wakeLoopRef.current = null;
      window.removeEventListener("scroll", startLoop);
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, [containerRef]);

  const setHoveredSource = useCallback((index: number) => {
    hoveredIndex.current = index;

    // With reduced motion there is no loop, so apply the highlight straight away
    const current = live.current;
    if (current.reducedMotion) {
      current.hover = current.hover.map((_, i) => (i === index ? 1 : 0));
      onFrameRef.current?.(current);
      setFrame(snapshot(current));
      return;
    }

    wakeLoopRef.current?.();
  }, []);

  return { frame, setHoveredSource };
}

function createFrame(sourceCount: number): HeroFrame {
  return { time: 0, progress: 0, hover: Array(sourceCount).fill(0), reducedMotion: false };
}

/** A copy of the live values for React state, so later in-place updates do not leak into it. */
function snapshot(frame: HeroFrame): HeroFrame {
  return { ...frame, hover: [...frame.hover] };
}
