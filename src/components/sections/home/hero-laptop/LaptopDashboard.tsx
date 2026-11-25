import { Check } from "lucide-react";

import { clamp01, easeOutCubic, smootherStep } from "@/lib/animation";
import { cn } from "@/lib/utils";
import { fillTemplate, formatMetric } from "@/lib/format";
import type { DashboardMetric, HeroDashboardContent, HeroFlowItem } from "@/types";

interface LaptopDashboardProps {
  content: HeroDashboardContent;
  sources: HeroFlowItem[];
  /** 0 to 1. Numbers count up, the donut fills and sources reconcile as this grows. */
  progress: number;
  /** Hover level per source chip, 0 to 1. */
  hover: number[];
}

/**
 * The product screen inside the laptop. Every label and number comes from
 * src/data/home.ts; this component only decides how far along each one is.
 */
export function LaptopDashboard({ content, sources, progress, hover }: LaptopDashboardProps) {
  const anyHover = Math.max(0, ...hover);

  // Each source reconciles in turn between 20% and about 75% of progress
  const reconciled = sources.map((_, index) => clamp01((progress - (0.2 + 0.18 * index)) / 0.07) >= 0.5);
  const doneCount = reconciled.filter(Boolean).length;

  return (
    <div className="flex h-90.5 w-140">
      <Sidebar items={content.sidebar} glowItem={content.sidebarSourcesItem} glow={anyHover} />

      <div className="flex min-w-0 flex-1 flex-col px-3.5 pt-3.5">
        <div className="flex h-5.5 items-center justify-between">
          <span className="text-sm leading-none font-semibold text-ink">{content.title}</span>
          <span className="rounded-full bg-surface-strong px-[0.5625rem] py-[0.1875rem] text-[0.8125rem] font-medium text-[#4A4A52]">
            {content.badge}
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {content.metrics.map((metric, index) => (
            <MetricCard key={metric.label} metric={metric} index={index} progress={progress} />
          ))}
        </div>

        <div className="mt-2.5 grid grid-cols-[9.125rem_1fr] gap-2">
          <EntityDonut title={content.entities.title} total={content.entities.total} unit={content.entities.unit} progress={progress} />

          <div className="h-49 rounded-[0.625rem] border border-[#E7E7EA] bg-panel px-2 pt-[0.5625rem] pb-2">
            <p className="px-1 pb-1 text-[0.8125rem] leading-[1.2] font-semibold text-ink-soft">{content.sources.title}</p>
            {sources.map((source, index) => (
              <SourceRow
                key={source.label}
                label={source.label}
                done={reconciled[index]}
                hover={hover[index] ?? 0}
                doneLabel={content.sources.reconciledLabel}
                pendingLabel={content.sources.pendingLabel}
              />
            ))}
          </div>
        </div>

        <StatusBar content={content.status} progress={progress} done={doneCount} total={sources.length} />
      </div>
    </div>
  );
}

/** Left menu of the app. The first item is active; the sources item lights up on hover. */
function Sidebar({ items, glowItem, glow }: { items: string[]; glowItem: string; glow: number }) {
  return (
    <div className="w-31.5 flex-none border-r border-[rgba(11,18,36,0.08)] bg-surface px-2 py-3.5">
      <div className="h-1.5" />
      {items.map((label, index) => {
        const isActive = index === 0;
        const glowLevel = label === glowItem ? glow : 0;
        const isStrong = isActive || glowLevel > 0.5;

        return (
          <div
            key={label}
            className={cn(
              "flex h-[1.6875rem] items-center gap-2 rounded-md px-2 text-[0.8125rem] whitespace-nowrap",
              isStrong ? "font-semibold text-ink" : "font-medium text-muted",
            )}
            style={{
              backgroundColor: isActive ? "rgba(11,18,36,0.07)" : `rgba(11,18,36,${(0.05 * glowLevel).toFixed(3)})`,
            }}
          >
            <span className={cn("size-[0.3125rem] flex-none rounded-full", isActive ? "bg-brand-hover" : "bg-[#B0B0B8]")} />
            {label}
          </div>
        );
      })}
    </div>
  );
}

/** A headline figure that counts up from zero. Cards start one after another. */
function MetricCard({ metric, index, progress }: { metric: DashboardMetric; index: number; progress: number }) {
  const countUp = easeOutCubic((progress - 0.12) / 0.62);
  const fraction = clamp01(countUp * 1.1 - index * 0.04);
  const hasStarted = progress > 0.05;

  return (
    <div
      className="rounded-[0.625rem] border bg-panel px-2.5 pt-[0.5625rem] pb-2.5"
      style={{
        borderColor: `rgba(11,18,36,${(0.07 + 0.05 * fraction).toFixed(3)})`,
        opacity: 0.55 + 0.45 * fraction,
      }}
    >
      <p className="text-[0.8125rem] leading-[1.2] font-medium text-muted">{metric.label}</p>
      <p
        className={cn(
          "mt-[0.3125rem] text-2xl leading-[1.1] font-semibold tracking-[-0.01em] tabular-nums",
          hasStarted ? "text-ink" : "text-[#B0B0B8]",
        )}
      >
        {hasStarted ? formatMetric(metric, fraction) : "—"}
      </p>
    </div>
  );
}

// Four equal segments around the donut; the small gap between them is 25 - 23.2
const DONUT_SEGMENTS = ["#4E9FD8", "#4E9FD8", "#9AA6BF", "#AE1015"];
const SEGMENT_SHARE = 100 / DONUT_SEGMENTS.length;
const SEGMENT_LENGTH = SEGMENT_SHARE - 1.8;

/** Ring chart whose segments draw in one after another while the total counts up. */
function EntityDonut({ title, total, unit, progress }: { title: string; total: number; unit: string; progress: number }) {
  const fill = smootherStep((progress - 0.1) / 0.75);

  return (
    <div className="h-49 rounded-[0.625rem] border border-[#E7E7EA] bg-panel px-2 py-[0.5625rem]">
      <p className="text-[0.8125rem] leading-[1.2] font-semibold whitespace-nowrap text-ink-soft">{title}</p>

      <div className="relative mx-auto mt-6.5 size-24">
        {/* pathLength="100" lets each segment be measured in percent of the ring */}
        <svg viewBox="0 0 96 96" aria-hidden="true" className="block size-full -rotate-90">
          <circle cx="48" cy="48" r="39" fill="none" stroke="rgba(11,18,36,0.09)" strokeWidth="10" />
          {DONUT_SEGMENTS.map((color, index) => {
            const length = Math.max(0, Math.min(SEGMENT_LENGTH, fill * 100 - SEGMENT_SHARE * index));
            return (
              <circle
                key={index}
                cx="48"
                cy="48"
                r="39"
                fill="none"
                pathLength={100}
                strokeWidth="10"
                stroke={color}
                strokeDasharray={`${length.toFixed(2)} 100`}
                strokeDashoffset={-SEGMENT_SHARE * index}
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center leading-[1.1]">
          <span className="text-2xl font-semibold text-ink tabular-nums">{Math.round(total * fill)}</span>
          <span className="mt-0.5 text-[0.8125rem] text-muted">{unit}</span>
        </div>
      </div>
    </div>
  );
}

interface SourceRowProps {
  label: string;
  done: boolean;
  hover: number;
  doneLabel: string;
  pendingLabel: string;
}

/** One data source with its reconciliation status. Highlights while its chip is hovered. */
function SourceRow({ label, done, hover, doneLabel, pendingLabel }: SourceRowProps) {
  return (
    <div
      className="mt-0.5 flex h-8.5 items-center gap-2 rounded-[0.4375rem] border-l-2 px-2"
      style={{
        borderLeftColor: hover > 0.05 ? `rgba(174,16,21,${hover.toFixed(2)})` : "transparent",
        backgroundColor: `rgba(11,18,36,${(0.07 * hover).toFixed(3)})`,
      }}
    >
      {done ? (
        <span className="flex size-4 flex-none items-center justify-center rounded-full bg-success text-white">
          <Check aria-hidden="true" strokeWidth={3.5} className="size-2.5" />
        </span>
      ) : (
        <span className="flex size-4 flex-none items-center justify-center rounded text-xs leading-none font-bold text-[#4A3000] bg-warning">
          !
        </span>
      )}
      <span className={cn("min-w-0 flex-1 text-[0.8125rem] whitespace-nowrap", hover > 0.5 ? "font-semibold text-ink" : "font-medium text-[#2E2E33]")}>
        {label}
      </span>
      <span className={cn("flex-none text-[0.8125rem] font-medium", done ? "text-success" : "text-warning-text")}>
        {done ? doneLabel : pendingLabel}
      </span>
    </div>
  );
}

interface StatusBarProps {
  content: HeroDashboardContent["status"];
  progress: number;
  done: number;
  total: number;
}

/** Bottom line of the screen: waiting, reconciling with a live count, or complete. */
function StatusBar({ content, progress, done, total }: StatusBarProps) {
  const isComplete = progress >= 0.9;
  const isWaiting = progress < 0.05;

  const text = isComplete
    ? content.complete
    : fillTemplate(isWaiting ? content.waiting : content.inProgress, { done, total });

  return (
    <div className="mt-auto flex h-7.5 items-center border-t border-sky-soft/60">
      <span
        className={cn(
          "flex items-center gap-2 text-[0.8125rem] font-medium",
          isComplete ? "text-success" : isWaiting ? "text-warning-text" : "text-body",
        )}
      >
        <span className={cn("size-[0.4375rem] rounded-full", isComplete ? "bg-success" : "bg-warning")} />
        {text}
      </span>
    </div>
  );
}
