"use client";

import { useEffect, useRef, type RefObject } from "react";

import { rem } from "@/lib/animation";

import { heroScrollProgress } from "../hero-laptop/scrollProgress";
import { computeFrame, computeLayout, DESIGN_WIDTH, ZOOM_DISTANCE, type ZoomLayout, type ZoomTargets } from "./zoomMath";

export interface ScrollZoomRefs {
  trackRef: RefObject<HTMLDivElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  boxRef: RefObject<HTMLDivElement | null>;
  darknessRef: RefObject<HTMLDivElement | null>;
  heroClipRef: RefObject<HTMLDivElement | null>;
  heroRef: RefObject<HTMLDivElement | null>;
  shadowRef: RefObject<HTMLDivElement | null>;
  howItWorksRef: RefObject<HTMLDivElement | null>;
}

// Below this width the homepage is a normal stacked page with no zoom
const DESKTOP_MIN_WIDTH = 1024;
// Fraction of the remaining scroll distance covered each frame. Higher keeps the zoom closer
// to the scroll position, so it never feels like it is lagging behind.
const SMOOTHING = 0.25;

/**
 * Drives the homepage scroll zoom on desktop.
 *
 * It measures where the laptop screen and the How it works panel are, then on every
 * animation frame turns the scroll position into transforms, a crop and opacities.
 * All writes go straight to element styles; React never re-renders during the zoom.
 * The frame loop only runs while the animation is catching up with the scroll position.
 * Returns the refs to attach to the stage elements.
 */
export function useScrollZoom(): ScrollZoomRefs {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const darkness = useRef<HTMLDivElement>(null);
  const heroClip = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const howItWorks = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const refs = { track, stage, box, darkness, heroClip, hero, shadow, howItWorks };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let layout: ZoomLayout | null = null;
    let targets: ZoomTargets | null = null;
    let trackTop = 0;
    let target = 0;
    let smoothed = 0;
    let frame = 0;
    // Set once the hero has zoomed away, so it can be rebuilt when the visitor comes back
    let hasZoomed = false;

    /** Clears every inline style so the mobile layout is untouched. */
    const reset = () => {
      for (const ref of Object.values(refs)) ref.current?.removeAttribute("style");
      heroScrollProgress.current = 0;
    };

    /** Position of an element relative to the stage box, in design pixels. */
    const measureIn = (element: Element, box: DOMRect, scale: number) => {
      const rect = element.getBoundingClientRect();
      return {
        x: (rect.left - box.left + rect.width / 2) / scale,
        y: (rect.top - box.top + rect.height / 2) / scale,
        width: rect.width / scale,
        height: rect.height / scale,
      };
    };

    const measure = () => {
      const { track, stage, box, hero, howItWorks } = refs;
      if (!track.current || !stage.current || !box.current || !hero.current || !howItWorks.current) return;

      if (window.innerWidth < DESKTOP_MIN_WIDTH) {
        layout = null;
        reset();
        return;
      }

      layout = computeLayout(window.innerWidth, window.innerHeight);
      const { scale } = layout;

      track.current.style.height = `${(layout.stageHeight + ZOOM_DISTANCE) * scale}px`;
      stage.current.style.height = `${layout.stageHeight * scale}px`;
      stage.current.style.top = `${-layout.preScroll}px`;
      box.current.style.height = rem(layout.stageHeight);
      howItWorks.current.style.top = rem(layout.howItWorksTop);

      // Measure both ends of the zoom with the layers at rest
      hero.current.style.transform = "none";
      howItWorks.current.style.display = "block";
      howItWorks.current.style.transform = "none";
      const boxRect = box.current.getBoundingClientRect();
      const screen = hero.current.querySelector("[data-zoom-source]");
      const panel = howItWorks.current.querySelector("[data-zoom-target]");
      if (!screen || !panel) return;

      const screenRect = measureIn(screen, boxRect, scale);
      const panelRect = measureIn(panel, boxRect, scale);
      targets = {
        screen: { x: screenRect.x, y: screenRect.y, halfWidth: screenRect.width / 2, halfHeight: screenRect.height / 2 },
        panel: { x: panelRect.x, y: panelRect.y, width: panelRect.width },
      };

      trackTop = track.current.getBoundingClientRect().top + window.scrollY;
      target = window.scrollY - trackTop;
      smoothed = target;
      draw();
    };

    const draw = () => {
      if (!layout || !targets) return;
      const { darkness, heroClip, hero, shadow, howItWorks } = refs;
      if (!darkness.current || !heroClip.current || !hero.current || !shadow.current || !howItWorks.current) return;

      const progress = Math.max(0, smoothed - layout.preScroll) / layout.scale / ZOOM_DISTANCE;
      const zoom = computeFrame(progress, layout, targets);
      const { screen } = targets;

      heroScrollProgress.current = zoom.dashboardProgress;
      if (progress > 0) hasZoomed = true;

      darkness.current.style.opacity = zoom.darkness.toFixed(3);

      // Hero: move and scale around the laptop screen centre
      const heroStyle = hero.current.style;
      heroStyle.transformOrigin = `${rem(screen.x)} ${rem(screen.y)}`;
      heroStyle.transform = `translate(${rem(zoom.hero.translateX)}, ${rem(zoom.hero.translateY)}) scale(${zoom.hero.scale.toFixed(4)})`;

      // Crop to the screen card. display:none once faded out, which also stops the
      // laptop and wave animations inside, because they only run while visible.
      const clipStyle = heroClip.current.style;
      const { card, cropAmount } = zoom;
      const inset = (edge: number) => rem(Math.max(0, edge) * cropAmount);
      clipStyle.clipPath = zoom.isCropped
        ? `inset(${inset(card.top)} ${inset(DESIGN_WIDTH - card.left - card.width)} ${inset(layout.stageHeight - card.top - card.height)} ${inset(card.left)} round ${rem(card.radius * cropAmount)})`
        : "";
      clipStyle.opacity = zoom.heroCard.toFixed(3);
      clipStyle.display = zoom.heroCard <= 0 ? "none" : "";
      clipStyle.pointerEvents = progress < 0.05 ? "" : "none";

      const shadowStyle = shadow.current.style;
      shadowStyle.opacity = zoom.shadow.toFixed(3);
      shadowStyle.left = rem(card.left);
      shadowStyle.top = rem(card.top);
      shadowStyle.width = rem(card.width);
      shadowStyle.height = rem(card.height);
      shadowStyle.borderRadius = rem(card.radius);

      // How it works rises in; it is only clickable once almost fully shown
      const hiwStyle = howItWorks.current.style;
      hiwStyle.display = zoom.howItWorks <= 0 ? "none" : "block";
      hiwStyle.opacity = zoom.howItWorks.toFixed(3);
      hiwStyle.transform = `translateY(${rem(28 * (1 - zoom.howItWorks))})`;
      hiwStyle.pointerEvents = zoom.howItWorks > 0.9 ? "auto" : "none";
    };

    /*
      will-change keeps the zooming hero on its own GPU layer, which keeps scrolling smooth,
      but the browser then draws that layer once and stretches it, so text blurs at 2-3x.
      It is set only while the zoom is moving; once it rests, the browser redraws the hero
      sharp at its current size.
    */
    const setMoving = (isMoving: boolean) => {
      if (hero.current) hero.current.style.willChange = isMoving ? "transform" : "";
    };

    /*
      After a zoom the browser keeps painting the hero in a slow way, and the moving wave dots
      then drop the page to about 20 fps. Hiding and showing the hero in the same frame makes
      the browser rebuild it, which brings it back to full speed. Nothing flashes on screen.
    */
    const refreshHero = () => {
      const clip = refs.heroClip.current;
      if (!clip) return;
      clip.style.display = "none";
      void clip.offsetHeight;
      clip.style.display = "";
      hasZoomed = false;
    };

    const loop = () => {
      const gap = target - smoothed;
      if (Math.abs(gap) < 0.2) {
        smoothed = target;
        draw();
        setMoving(false);
        if (hasZoomed && smoothed <= (layout?.preScroll ?? 0)) refreshHero();
        frame = 0;
        return;
      }
      smoothed += gap * SMOOTHING;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const handleScroll = () => {
      if (!layout) return;
      target = window.scrollY - trackTop;
      if (reducedMotion) {
        // No smoothing: the zoom follows the scrollbar exactly
        smoothed = target;
        draw();
      } else if (!frame) {
        setMoving(true);
        frame = requestAnimationFrame(loop);
      }
    };

    measure();
    // Fonts and the laptop image can shift layout after the first paint
    document.fonts?.ready.then(measure);
    window.addEventListener("load", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", handleScroll);
      reset();
    };
  }, []);

  return {
    trackRef: track,
    stageRef: stage,
    boxRef: box,
    darknessRef: darkness,
    heroClipRef: heroClip,
    heroRef: hero,
    shadowRef: shadow,
    howItWorksRef: howItWorks,
  };
}
