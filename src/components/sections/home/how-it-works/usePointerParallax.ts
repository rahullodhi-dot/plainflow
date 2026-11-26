"use client";

import { useEffect, type RefObject } from "react";

/** How one layer reacts to the pointer, given its position from -1 to 1 on each axis. */
export interface ParallaxLayer {
  ref: RefObject<HTMLElement | SVGElement | null>;
  transform: (x: number, y: number) => string;
}

// Fraction of the remaining distance covered each frame, for a smooth trailing feel
const EASING = 0.2;

/**
 * Moves decorative layers slightly with the pointer while it is over `areaRef`.
 * Runs only while the pointer moves and stops once the layers settle, and does nothing
 * for visitors who prefer reduced motion. Transforms are written straight to the DOM.
 */
export function usePointerParallax(areaRef: RefObject<HTMLElement | null>, layers: ParallaxLayer[]) {
  useEffect(() => {
    const area = areaRef.current;
    if (!area || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let frame = 0;

    const tick = () => {
      const dx = pointer.targetX - pointer.x;
      const dy = pointer.targetY - pointer.y;
      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
        frame = 0;
        return;
      }
      pointer.x += dx * EASING;
      pointer.y += dy * EASING;
      for (const layer of layers) {
        if (layer.ref.current) layer.ref.current.style.transform = layer.transform(pointer.x, pointer.y);
      }
      frame = requestAnimationFrame(tick);
    };

    const handleMove = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const handleLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    area.addEventListener("pointermove", handleMove, { passive: true });
    area.addEventListener("pointerleave", handleLeave);
    return () => {
      area.removeEventListener("pointermove", handleMove);
      area.removeEventListener("pointerleave", handleLeave);
      cancelAnimationFrame(frame);
    };
    // The layer list is created once by the caller and never changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [areaRef]);
}
