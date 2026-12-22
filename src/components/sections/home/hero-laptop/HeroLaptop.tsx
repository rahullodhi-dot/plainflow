"use client";

import { useCallback, useRef } from "react";

import { cn } from "@/lib/utils";
import type { HeroDashboardContent, HeroFlowItem } from "@/types";

import { FlowChip } from "./FlowChip";
import { FlowLines, type FlowLinesHandle } from "./FlowLines";
import { outcomeLitLevel, rowCenterY } from "./geometry";
import { LaptopDashboard } from "./LaptopDashboard";
import { LaptopFrame } from "./LaptopFrame";
import { useHeroTimeline, type HeroFrame } from "./useHeroTimeline";

interface HeroLaptopProps {
  sources: HeroFlowItem[];
  outcomes: HeroFlowItem[];
  dashboard: HeroDashboardContent;
  /** Accessible description of the whole diagram. */
  label: string;
  /** Optional 0 to 100 progress from outside (the scroll zoom). Auto plays when left out. */
  progress?: number;
  className?: string;
}

/**
 * Desktop hero visual: data source chips on the left, tangled lines flowing into a
 * laptop running the Plainflow dashboard, and clean lines leaving towards outcome chips.
 *
 * The component is a fixed 1440 x 520 design canvas (90rem x 32.5rem), so it scales
 * with the page like everything else on desktop.
 */
export function HeroLaptop({ sources, outcomes, dashboard, label, progress, className }: HeroLaptopProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<FlowLinesHandle>(null);

  // The lines are redrawn every frame outside React; see FlowLines and useHeroTimeline
  const drawLines = useCallback((liveFrame: HeroFrame) => linesRef.current?.draw(liveFrame), []);

  const { frame, setHoveredSource } = useHeroTimeline({
    sourceCount: sources.length,
    progress,
    containerRef,
    onFrame: drawLines,
  });

  // The screen, its figures and every chip show straight away, already reconciled. Only the
  // lines still play the tangled to clean animation, and the outcome chips light up with them.
  const screenOpacity = 1;
  const dashboardProgress = 1;

  return (
    <div ref={containerRef} role="group" aria-label={label} className={cn("relative h-130 w-360", className)}>
      <FlowLines ref={linesRef} sourceCount={sources.length} outcomeCount={outcomes.length} />

      <LaptopFrame screenOpacity={screenOpacity}>
        <LaptopDashboard content={dashboard} sources={sources} progress={dashboardProgress} hover={frame.hover} />
      </LaptopFrame>

      {sources.map((item, index) => (
        <FlowChip
          key={item.label}
          item={item}
          side="left"
          centerY={rowCenterY(index, sources.length)}
          entrance={1}
          highlight={frame.hover[index] ?? 0}
          onPointerEnter={() => setHoveredSource(index)}
          onPointerLeave={() => setHoveredSource(-1)}
        />
      ))}

      {outcomes.map((item, index) => (
        <FlowChip
          key={item.label}
          item={item}
          side="right"
          centerY={rowCenterY(index, outcomes.length)}
          entrance={1}
          highlight={outcomeLitLevel(frame.progress, index)}
        />
      ))}
    </div>
  );
}
