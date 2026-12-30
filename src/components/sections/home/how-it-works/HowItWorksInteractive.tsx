"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

import type { HowItWorksContent } from "@/types";

import { MobileSteps } from "./MobileSteps";
import { ConnectScene } from "./scenes/ConnectScene";
import { ConsolidateScene } from "./scenes/ConsolidateScene";
import { ReportScene } from "./scenes/ReportScene";
import { StagePanel } from "./StagePanel";
import { StepAccordion } from "./StepAccordion";
import { createStepClock, StepClockContext } from "./stepClock";
import { usePointerParallax, type ParallaxLayer } from "./usePointerParallax";

interface HowItWorksInteractiveProps {
  content: HowItWorksContent;
  /** Eyebrow and heading, rendered on the server and passed in. */
  intro: ReactNode;
}

/**
 * Length of one step in scene time, in seconds. CSS reads the same value through
 * --step-duration, and every scene timing is written against it.
 */
const STEP_DURATION = 8;
/**
 * How much faster than scene time the steps actually play. 2 makes each step about
 * 4 real seconds (all three in about 12). The JS clock and every CSS animation inside the panel use the same
 * rate, so the scenes keep their timing relative to each other.
 */
const PLAYBACK_SPEED = 2;
/** Share of a step after which the scene starts to fade out (see step-scene in globals.css). */
const SCENE_FADE_OUT_AT = 0.95;
/**
 * Where some animations rest, in scene seconds, when a step is shown finished. The rest go to
 * the end. The scene stays visible, and the Consolidate rows stay unfolded above their total.
 */
const SETTLED_AT: Record<string, number> = {
  "step-scene": STEP_DURATION * SCENE_FADE_OUT_AT,
  collapse: 0,
  "fade-out": 0,
};
// Live values (lines, numbers) update 30 times a second
const TICK_INTERVAL_MS = 32;

/**
 * The interactive part of How it works: step selection, auto play, the animated panel and
 * the pointer parallax. The steps play through once, about 4 seconds each, while the
 * section is on screen, and stay on the finished last step. Picking a step stops the animation
 * and shows that step finished. The play button starts again from the first step.
 *
 * How the animation is split, for performance:
 * - Fades, bars, progress bars and the ring are CSS animations. Pausing sets
 *   animation-play-state on everything inside, so they all stop at the same moment.
 * - Wobbling lines and counting numbers follow a shared step clock and write to the DOM
 *   themselves. React only renders when the step or play state changes.
 * - Nothing runs while the section is off screen.
 */
export function HowItWorksInteractive({ content, intro }: HowItWorksInteractiveProps) {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  // True when the current step is shown finished and nothing moves
  const [isSettled, setIsSettled] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const clock = useMemo(() => createStepClock(), []);

  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const glowRedRef = useRef<HTMLDivElement>(null);
  const glowBlueRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<SVGSVGElement>(null);

  const isRunning = isPlaying && isInView && !reducedMotion;

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // A step starts from zero, or is shown finished when settled or with reduced motion.
  // Its CSS animations move to the same moment and play at the same speed as the clock.
  useEffect(() => {
    clock.set(isSettled || reducedMotion ? STEP_DURATION : 0);

    rootRef.current?.getAnimations({ subtree: true }).forEach((animation) => {
      if (!(animation instanceof CSSAnimation)) return;
      animation.playbackRate = PLAYBACK_SPEED;
      if (reducedMotion) return;
      const settledAt = SETTLED_AT[animation.animationName] ?? STEP_DURATION;
      animation.currentTime = isSettled ? settledAt * 1000 : 0;
    });
  }, [clock, step, isSettled, reducedMotion]);

  // The clock loop. It runs only while playing and on screen, and resumes where it stopped.
  useEffect(() => {
    if (!isRunning) return;

    const isLastStep = step === content.steps.length - 1;
    const stepEnd = isLastStep ? STEP_DURATION * SCENE_FADE_OUT_AT : STEP_DURATION;
    let elapsed = clock.getElapsed();
    let lastFrameAt = performance.now();
    let lastTickAt = 0;
    let frame = requestAnimationFrame(function loop(now) {
      // Cap the step so a long pause (for example a background tab) does not skip ahead.
      // The first frame's timestamp can be slightly earlier than lastFrameAt, so never go backwards.
      elapsed += Math.min(0.1, Math.max(0, (now - lastFrameAt) / 1000)) * PLAYBACK_SPEED;
      lastFrameAt = now;

      if (elapsed >= stepEnd) {
        if (isLastStep) {
          setIsPlaying(false);
          setIsSettled(true);
        } else {
          setStep(step + 1);
        }
        return;
      }
      if (now - lastTickAt >= TICK_INTERVAL_MS) {
        lastTickAt = now;
        clock.set(elapsed);
      }
      frame = requestAnimationFrame(loop);
    });

    return () => cancelAnimationFrame(frame);
  }, [isRunning, clock, step, content.steps.length]);

  const parallaxLayers = useMemo<ParallaxLayer[]>(
    () => [
      {
        ref: panelRef,
        transform: (x, y) =>
          `perspective(112.5rem) rotateY(${(x * 4.5).toFixed(2)}deg) rotateX(${(y * -3.5).toFixed(2)}deg) translate3d(${(x * 0.375).toFixed(3)}rem, ${(y * 0.25).toFixed(3)}rem, 0)`,
      },
      { ref: glowRedRef, transform: (x, y) => `translate(${(x * -2.5).toFixed(3)}rem, ${(y * -1.875).toFixed(3)}rem)` },
      { ref: glowBlueRef, transform: (x, y) => `translate(${(x * -3.4375).toFixed(3)}rem, ${(y * -2.5).toFixed(3)}rem)` },
      { ref: dotsRef, transform: (x, y) => `translate(${(x * -0.875).toFixed(3)}rem, ${(y * -0.625).toFixed(3)}rem)` },
    ],
    [],
  );
  usePointerParallax(rootRef, parallaxLayers);

  const selectStep = (index: number) => {
    setStep(index);
    setIsPlaying(false);
    setIsSettled(true);
  };

  const togglePlay = () => {
    if (isSettled) {
      setStep(0);
      setIsSettled(false);
    }
    setIsPlaying(!isPlaying);
  };

  const scenes = [
    <ConnectScene key="connect" content={content.connect} />,
    <ConsolidateScene key="consolidate" content={content.consolidate} />,
    <ReportScene key="report" content={content.report} />,
  ];

  return (
    <StepClockContext.Provider value={clock}>
      <div
        ref={rootRef}
        // CSS animations inside pause together with the clock. With reduced motion they are
        // left alone, because the global rule already shows them finished.
        data-paused={!isRunning && !reducedMotion}
        className="relative data-[paused=true]:**:[animation-play-state:paused]"
        style={{ "--step-duration": `${STEP_DURATION}s` } as CSSProperties}
      >
        <Decorations glowRedRef={glowRedRef} glowBlueRef={glowBlueRef} dotsRef={dotsRef} />

        <div className="relative z-1 lg:grid lg:grid-cols-[28.125rem_1fr] lg:items-start lg:gap-x-[4.375rem]">
          <div>
            {intro}

            <div className="mt-6.5 hidden lg:block">
              <StepAccordion steps={content.steps} active={step} onSelect={selectStep} />
            </div>
            <div className="lg:hidden">
              <MobileSteps content={content} active={step} onSelect={selectStep} />
            </div>

            {/* Phones and tablets; desktop shows this line under the panel */}
            <p className="mt-5 text-sm leading-[1.55] text-white/72 lg:hidden">{content.assurance}</p>
          </div>

          <div className="hidden justify-self-end lg:block">
            <div ref={panelRef} className="-mt-1.5 will-change-transform">
              <StagePanel content={content} step={step} isPlaying={isPlaying} onTogglePlay={togglePlay}>
                {scenes[step]}
              </StagePanel>
            </div>
            <p className="mt-6 max-w-140 text-sm leading-[1.5] text-white/72">{content.assurance}</p>
          </div>
        </div>
      </div>
    </StepClockContext.Provider>
  );
}

interface DecorationsProps {
  glowRedRef: RefObject<HTMLDivElement | null>;
  glowBlueRef: RefObject<HTMLDivElement | null>;
  dotsRef: RefObject<SVGSVGElement | null>;
}

// Positions of the small dot triangle in the top right corner
const CORNER_DOTS = [88, 68, 48, 28, 8].flatMap((x, column) =>
  [12, 32, 52, 72, 92].slice(0, 5 - column).map((y) => [x, y] as const),
);

/** Desktop only background shapes: two soft glows and a corner dot pattern. */
function Decorations({ glowRedRef, glowBlueRef, dotsRef }: DecorationsProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      <div
        ref={glowRedRef}
        className="absolute top-[12.75rem] -left-[16.25rem] size-140 rounded-full bg-[radial-gradient(circle,rgba(174,16,21,0.1)_0%,rgba(174,16,21,0)_68%)]"
      />
      <div
        ref={glowBlueRef}
        className="absolute top-[6.5rem] left-[56.25rem] size-160 rounded-full bg-[radial-gradient(circle,rgba(78,159,216,0.14)_0%,rgba(78,159,216,0)_68%)]"
      />
      <svg ref={dotsRef} viewBox="0 0 100 100" className="absolute -top-[4.875rem] -right-10 size-16 fill-white/75">
        {CORNER_DOTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={3} />
        ))}
      </svg>
    </div>
  );
}
