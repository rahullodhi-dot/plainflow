"use client";

import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/layout/Header";

/** Sticky desktop navigation that appears after the homepage scroll stage. */
export function HomeStickyHeader() {
  const markerRef = useRef<HTMLDivElement>(null);
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;

    const updateVisibility = () => {
      setIsPastHero(marker.getBoundingClientRect().top <= 0);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <>
      <div ref={markerRef} aria-hidden="true" className="h-px" />
      {isPastHero ? <Header className="hidden lg:block" /> : null}
    </>
  );
}
