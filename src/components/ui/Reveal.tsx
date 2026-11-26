"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  /** Wait before rising in, in milliseconds, to stagger several blocks. */
  delay?: number;
  className?: string;
  /** If true, renders immediately without waiting for observer (ideal for above-the-fold hero blocks). */
  immediate?: boolean;
}

// Module-level shared IntersectionObserver to avoid allocating separate observers per block
let sharedObserver: IntersectionObserver | null = null;
const observerCallbacks = new Map<Element, () => void>();

function getSharedObserver() {
  if (typeof window === "undefined") return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const callback = observerCallbacks.get(entry.target);
            if (callback) {
              callback();
              observerCallbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
            }
          }
        });
      },
      {
        rootMargin: "60px 0px",
      },
    );
  }
  return sharedObserver;
}

/**
 * Fades and lifts its content into place the first time it scrolls on screen.
 * Uses a single shared IntersectionObserver across all components to eliminate
 * main-thread overhead and avoid repeated style recalculations.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(
    () => immediate || (typeof window !== "undefined" && !("IntersectionObserver" in window)),
  );

  useEffect(() => {
    if (immediate) return;
    const element = ref.current;
    if (!element) return;

    const observer = getSharedObserver();
    if (!observer) return;

    observerCallbacks.set(element, () => setIsVisible(true));
    observer.observe(element);

    return () => {
      observerCallbacks.delete(element);
      observer.unobserve(element);
    };
  }, [immediate]);

  return (
    <div
      ref={ref}
      className={cn(
        immediate
          ? ""
          : isVisible
            ? "animate-reveal"
            : "opacity-0",
        className,
      )}
      style={!immediate && isVisible && delay > 0 ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
