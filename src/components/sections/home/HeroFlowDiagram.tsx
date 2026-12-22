import { Check } from "lucide-react";

import { formatMetric } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { HeroDashboardContent, HeroFlowItem } from "@/types";

import { heroIcons } from "./heroIcons";
import { HeroFlowLines } from "./HeroFlowLines";

interface HeroFlowDiagramProps {
  sources: HeroFlowItem[];
  outcomes: HeroFlowItem[];
  dashboard: HeroDashboardContent;
  label: string;
  className?: string;
}

/**
 * Mobile and tablet version of the hero visual (HomeR.dc.html).
 * A static, lighter take on the laptop: sources at the top, lines joining into a
 * dashboard card in its finished state, outcomes underneath.
 * It reads from the same data as the desktop laptop, so the numbers always match.
 */
export function HeroFlowDiagram({ sources, outcomes, dashboard, label, className }: HeroFlowDiagramProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("relative mx-auto mt-10 w-full max-w-160 animate-fade-up [animation-delay:420ms] sm:mt-12", className)}
    >
      <SourceChips sources={sources} />
      <HeroFlowLines count={sources.length} />

      <div className="relative">
        {/* Soft red and blue glow so the card lifts off the page */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-4 top-6 -bottom-6 rounded-[2rem] bg-linear-to-br from-sky/30 via-brand/15 to-sky-soft/30 blur-2xl"
        />
        <DashboardCard dashboard={dashboard} sources={sources} />
      </div>

      <OutcomeTiles outcomes={outcomes} />
    </div>
  );
}

/** The four results as small icon tiles, two by two on phones and one row on tablets. */
function OutcomeTiles({ outcomes }: { outcomes: HeroFlowItem[] }) {
  return (
    <ul className="relative mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {outcomes.map((outcome) => {
        const Icon = heroIcons[outcome.icon];
        return (
          <li
            key={outcome.label}
            className="flex min-w-0 items-center gap-2 rounded-[0.875rem] bg-linear-to-br from-white to-[#FFF5F6] px-2.5 py-2.5 text-left text-xs font-semibold text-brand shadow-[0_0_0_1px_rgba(139,0,13,0.18),0_0.625rem_1.375rem_-1.125rem_rgba(139,0,13,0.45)] min-[390px]:text-[0.8125rem]"
          >
            <span className="flex size-7 flex-none items-center justify-center rounded-lg bg-brand text-white">
              <Icon aria-hidden="true" strokeWidth={2} className="size-3.5" />
            </span>
            <span className="leading-tight">{outcome.label}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Two columns of chips on phones, one row of four stacked chips on tablets. */
function SourceChips({ sources }: { sources: HeroFlowItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {sources.map((source) => {
        const Icon = heroIcons[source.icon];
        return (
          <li
            key={source.label}
            className={
              "flex h-12 min-w-0 items-center gap-1.5 rounded-[0.875rem] bg-white px-2 text-left text-xs font-semibold whitespace-nowrap text-ink " +
              "shadow-[0_0_0_1px_#E7E7EA,0_0.625rem_1.375rem_-1.125rem_rgba(10,10,11,0.4)] " +
              "min-[390px]:gap-2 min-[390px]:px-2.5 min-[390px]:text-[0.8125rem] " +
              "sm:h-21 sm:flex-col sm:justify-center sm:text-center"
            }
          >
            <span className="flex size-6 flex-none items-center justify-center rounded-full bg-[#F3F3F5] text-body min-[390px]:size-6.5">
              <Icon aria-hidden="true" strokeWidth={1.8} className="size-3.5 min-[390px]:size-[0.9375rem]" />
            </span>
            <span className="truncate">{source.label}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** The dashboard in its finished state, framed like a device screen. */
function DashboardCard({ dashboard, sources }: { dashboard: HeroDashboardContent; sources: HeroFlowItem[] }) {
  return (
    <div className="relative rounded-[1.25rem] bg-[#0D0D12] p-1.5 shadow-[0_1.875rem_3.75rem_-1.875rem_rgba(10,10,11,0.55),0_0_0_1px_rgba(255,255,255,0.08)]">
      <div className="rounded-[0.9375rem] bg-white p-3.5 text-left min-[390px]:p-4">
        <div className="flex items-center justify-between gap-2.5">
          <span className="text-[0.9375rem] font-semibold text-ink">{dashboard.title}</span>
          <span className="shrink-0 rounded-full bg-surface-strong px-2.5 py-1 text-xs font-medium whitespace-nowrap text-[#4A4A52]">{dashboard.badge}</span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {dashboard.metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={cn(
                "min-w-0 rounded-[0.625rem] p-2 min-[390px]:p-2.5",
                // The first figure leads, so it gets the brand colour
                index === 0 ? "bg-brand text-white" : "bg-panel shadow-[inset_0_0_0_1px_#EBEBEE]",
              )}
            >
              <p className={cn("text-xs", index === 0 ? "text-white/75" : "text-muted")}>{metric.label}</p>
              <p
                className={cn(
                  "mt-1 text-[0.9375rem] font-semibold tabular-nums min-[390px]:text-[1.0625rem] sm:text-[1.375rem]",
                  index === 0 ? "text-white" : "text-ink",
                )}
              >
                {formatMetric(metric)}
              </p>
            </div>
          ))}
        </div>

        <ul className="mt-3 rounded-xl px-3 py-1 shadow-[inset_0_0_0_1px_#EBEBEE]">
          {sources.map((source) => (
            <li
              key={source.label}
              className="flex items-center justify-between gap-2.5 border-b border-sky-soft/60 py-[0.5625rem] text-sm text-ink-soft last:border-b-0"
            >
              {source.label}
              <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-success">
                <span className="flex size-[0.9375rem] items-center justify-center rounded-full bg-success text-white">
                  <Check aria-hidden="true" strokeWidth={3.5} className="size-2.5" />
                </span>
                {dashboard.sources.reconciledLabel}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-3 flex items-center gap-2 text-[0.8125rem] font-medium text-success">
          <span aria-hidden="true" className="relative inline-flex size-[0.4375rem]">
            <span className="absolute inset-0 animate-pulse-live rounded-full bg-success" />
            <span className="relative size-[0.4375rem] rounded-full bg-success" />
          </span>
          {dashboard.status.complete}
        </p>
      </div>
    </div>
  );
}
