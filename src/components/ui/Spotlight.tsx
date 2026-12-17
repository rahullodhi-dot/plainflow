"use client";

import type { PointerEvent } from "react";

import { cn } from "@/lib/utils";

/** Put on a card as onPointerMove so the glow inside it follows the pointer. */
export function trackSpotlight(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
  card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
}

interface SpotlightProps {
  /** Stronger glow for dark cards. */
  isOnDark?: boolean;
}

/**
 * Soft red glow that follows the pointer over a card.
 * Used on the case studies quote and video cards. The card needs "group relative" and
 * onPointerMove={trackSpotlight}.
 */
export function Spotlight({ isOnDark = false }: SpotlightProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100",
        isOnDark
          ? "bg-[radial-gradient(26.25rem_circle_at_var(--spot-x,50%)_var(--spot-y,50%),rgba(221,43,76,0.22),transparent_60%)]"
          : "bg-[radial-gradient(26.25rem_circle_at_var(--spot-x,50%)_var(--spot-y,50%),rgba(221,43,76,0.1),transparent_60%)]",
      )}
    />
  );
}
