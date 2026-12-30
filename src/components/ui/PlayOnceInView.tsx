"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface PlayOnceInViewProps {
  children: ReactNode;
}

/**
 * Holds every CSS animation inside it on the first frame until it scrolls on screen, then
 * lets them run. Pair it with animations that play once and keep their last frame.
 * Used by the steps on /product-and-solutions.
 */
export function PlayOnceInView({ children }: PlayOnceInViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // Start once the top of the block is clearly on screen, not at its first pixel
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasStarted(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-waiting={!hasStarted}
      className="data-[waiting=true]:**:[animation-play-state:paused] data-[waiting=true]:**:after:[animation-play-state:paused]"
    >
      {children}
    </div>
  );
}
