import { Check } from "lucide-react";

import { formatMetric } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { HeroDashboardContent, HeroFlowItem } from "@/types";

import { heroIcons } from "./heroIcons";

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
    <div role="group" aria-label={label} className={cn("relative mx-auto mt-9 w-full max-w-160 sm:mt-12", className)}>
      <SourceChips sources={sources} />
      <JoiningLines count={sources.length} />
      <DashboardCard dashboard={dashboard} sources={sources} />

      <ul className="mt-3.5 flex flex-wrap justify-center gap-2">
        {outcomes.map((outcome) => (
          <li
            key={outcome.label}
            className="inline-flex h-9 items-center rounded-full bg-white px-3.5 text-[0.8125rem] font-semibold text-brand shadow-[inset_0_0_0_1px_rgba(139,0,13,0.35)]"
          >
            {outcome.label}
          </li>
        ))}
      </ul>
    </div>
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
              "flex h-12 items-center gap-2 rounded-[0.875rem] bg-white px-2.5 text-left text-[0.8125rem] font-semibold whitespace-nowrap text-ink " +
              "shadow-[0_0_0_1px_#E7E7EA,0_0.625rem_1.375rem_-1.125rem_rgba(10,10,11,0.4)] " +
              "sm:h-21 sm:flex-col sm:justify-center sm:text-center"
            }
          >
            <span className="flex size-6.5 flex-none items-center justify-center rounded-full bg-[#F3F3F5] text-body">
              <Icon aria-hidden="true" strokeWidth={1.8} className="size-[0.9375rem]" />
            </span>
            {source.label}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Curves from each chip column down into the middle of the card.
 * preserveAspectRatio="none" stretches the drawing to the full width at any screen size.
 */
function JoiningLines({ count }: { count: number }) {
  const WIDTH = 320;
  const center = WIDTH / 2;

  return (
    <svg aria-hidden="true" viewBox={`0 0 ${WIDTH} 56`} preserveAspectRatio="none" fill="none" className="mx-auto block h-14 w-full">
      <defs>
        <linearGradient id="hero-flow-gradient" x1="0" y1="0" x2="0" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4E9FD8" />
          <stop offset="1" stopColor="#8B000D" />
        </linearGradient>
      </defs>
      <g stroke="url(#hero-flow-gradient)" strokeWidth="1.6" strokeLinecap="round">
        {Array.from({ length: count }, (_, index) => {
          const x = ((index + 0.5) * WIDTH) / count;
          return <path key={index} d={`M${x} 0 C ${x} 30, ${center} 26, ${center} 56`} />;
        })}
      </g>
    </svg>
  );
}

/** The dashboard in its finished state, framed like a device screen. */
function DashboardCard({ dashboard, sources }: { dashboard: HeroDashboardContent; sources: HeroFlowItem[] }) {
  return (
    <div className="rounded-[1.25rem] bg-[#0D0D12] p-1.5 shadow-[0_1.875rem_3.75rem_-1.875rem_rgba(10,10,11,0.55),0_0_0_1px_rgba(255,255,255,0.08)]">
      <div className="rounded-[0.9375rem] bg-white p-4 text-left">
        <div className="flex items-center justify-between gap-2.5">
          <span className="text-[0.9375rem] font-semibold text-ink">{dashboard.title}</span>
          <span className="rounded-full bg-surface-strong px-2.5 py-1 text-xs font-medium text-[#4A4A52]">{dashboard.badge}</span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {dashboard.metrics.map((metric) => (
            <div key={metric.label} className="rounded-[0.625rem] bg-panel p-2.5 shadow-[inset_0_0_0_1px_#EBEBEE]">
              <p className="text-xs text-muted">{metric.label}</p>
              <p className="mt-1 text-[1.0625rem] font-semibold text-ink tabular-nums sm:text-[1.375rem]">{formatMetric(metric)}</p>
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
          <span aria-hidden="true" className="size-[0.4375rem] rounded-full bg-success" />
          {dashboard.status.complete}
        </p>
      </div>
    </div>
  );
}
