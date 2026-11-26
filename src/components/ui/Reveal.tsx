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
        rootMargin: "80px 0px",
      },
    );
  }
  return sharedObserver;
}

/**
 * Fades and lifts its content into place the first time it scrolls on screen.
 * Optimized to eliminate Flash of Invisible Content (FOIC):
 * - If already in or near the viewport on mount, it reveals immediately without observer delay.
 * - Below-the-fold content observes and animates smoothly as the visitor scrolls down.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(() => immediate);

  useEffect(() => {
    if (immediate || isVisible) return;
    const element = ref.current;
    if (!element) return;

    const observer = getSharedObserver();
    if (!observer) {
      requestAnimationFrame(() => setIsVisible(true));
      return;
    }

    // Check if element is already intersecting on mount
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100) {
      requestAnimationFrame(() => setIsVisible(true));
      return;
    }

    observerCallbacks.set(element, () => setIsVisible(true));
    observer.observe(element);

    return () => {
      observerCallbacks.delete(element);
      observer.unobserve(element);
    };
  }, [immediate, isVisible]);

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
