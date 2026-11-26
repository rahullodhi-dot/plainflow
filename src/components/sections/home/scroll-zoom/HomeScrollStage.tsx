"use client";

import type { ReactNode } from "react";

import { useScrollZoom } from "./useScrollZoom";

interface HomeScrollStageProps {
  /** Header and hero. On desktop they zoom together. */
  hero: ReactNode;
  /** The How it works section, in its bare (no background) form. */
  howItWorks: ReactNode;
}

/**
 * The homepage scroll zoom from Main.dc.html (desktop only).
 *
 * A tall track holds a sticky stage. While the visitor scrolls through the track the stage
 * stays pinned, and the scroll position drives the animation: the hero zooms into the
 * laptop screen, the background turns dark, and the screen settles onto the How it works
 * panel, which then takes its place. When the track ends the page scrolls on as normal.
 *
 * On phones and tablets none of the stage styling applies: the hero and How it works are
 * simply stacked. See zoomMath.ts for the timeline and useScrollZoom.ts for the driver.
 */
export function HomeScrollStage({ hero, howItWorks }: HomeScrollStageProps) {
  const {
    trackRef,
    stageRef,
    boxRef,
    darknessRef,
    heroClipRef,
    heroRef,
    shadowRef,
    howItWorksRef,
  } = useScrollZoom();

  return (
    // Track: its height (set by the zoom) is the stage height plus the zoom distance
    <div ref={trackRef} className="relative">
      <div ref={stageRef} className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:justify-center lg:overflow-hidden lg:bg-white">
        {/* Dark background that fades in behind How it works */}
        <div
          ref={darknessRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden opacity-0 lg:block bg-[radial-gradient(45%_60%_at_92%_0%,rgba(139,0,13,0.34),rgba(139,0,13,0)_70%),radial-gradient(50%_60%_at_0%_100%,rgba(139,0,13,0.24),rgba(139,0,13,0)_70%),linear-gradient(180deg,#0A0A0E,#0C0C12)]"
        />

        {/* 1440 design-pixel box that every layer is positioned in */}
        <div ref={boxRef} className="relative lg:w-360 lg:flex-none">
          {/* Hero, cropped to the laptop screen once zoomed in */}
          <div ref={heroClipRef} className="relative lg:absolute lg:inset-0 lg:z-20 lg:overflow-hidden">
            <div ref={heroRef} className="lg:absolute lg:inset-x-0 lg:top-0">
              {hero}
            </div>
          </div>

          {/* Soft shadow and glass edge that follow the screen card while it settles */}
          <div
            ref={shadowRef}
            aria-hidden="true"
            className="pointer-events-none absolute z-10 hidden opacity-0 shadow-[0_3.125rem_5.625rem_-1.875rem_rgba(0,0,0,0.75),0_0_0_0.0625rem_rgba(255,255,255,0.18),0_0_0_0.5625rem_rgba(255,255,255,0.07)] lg:block"
          />

          {/* How it works, placed where it will finish so the screen lands on its panel */}
          <div ref={howItWorksRef} className="relative lg:absolute lg:inset-x-0 lg:z-0 lg:hidden lg:h-[48.75rem] lg:overflow-hidden">
            {howItWorks}
          </div>
        </div>
      </div>
    </div>
  );
}
