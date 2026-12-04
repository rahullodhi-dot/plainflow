"use client";

import { useEffect, useId, useMemo, useRef } from "react";

interface HeroFlowLinesProps {
  count: number;
}

const VIEWBOX_WIDTH = 320;
const VIEWBOX_HEIGHT = 56;

/**
 * Animated dotted connecting curves between the mobile source chips and dashboard card.
 *
 * Performance: collapses all curves into a single SVG `<path>` animated purely via CSS
 * `stroke-dashoffset` (`0` to `-28`, matching 4 cycles of `0.6 + 6.4 = 7`), with
 * `vectorEffect="non-scaling-stroke"`, zero JS animation loops, and automatic off-screen
 * pausing via `IntersectionObserver`.
 */
export function HeroFlowLines({ count }: HeroFlowLinesProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gradientId = useId();

  const combinedPath = useMemo(() => {
    const center = VIEWBOX_WIDTH / 2;
    return Array.from({ length: count }, (_, index) => {
      const x = ((index + 0.5) * VIEWBOX_WIDTH) / count;
      return `M${x} 0 C ${x} 30, ${center} 26, ${center} ${VIEWBOX_HEIGHT}`;
    }).join(" ");
  }, [count]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        svg.classList.toggle("animations-paused", !entry.isIntersecting);
      },
      { rootMargin: "100px 0px" },
    );

    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      preserveAspectRatio="none"
      fill="none"
      className="mx-auto block h-14 w-full"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2={VIEWBOX_HEIGHT} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4E9FD8" />
          <stop offset="1" stopColor="#8B000D" />
        </linearGradient>
      </defs>

      <path
        d={combinedPath}
        stroke={`url(#${gradientId})`}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray="0.6 6.4"
        vectorEffect="non-scaling-stroke"
        className="animate-hero-flow"
      />
    </svg>
  );
}
