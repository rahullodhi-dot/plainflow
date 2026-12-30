import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { fillTemplate } from "@/lib/format";
import type { HowItWorksContent } from "@/types";

interface MobileStepsProps {
  content: HowItWorksContent;
  active: number;
  onSelect: (index: number) => void;
}

// Light row used inside the mobile panel, matching the hero mobile card
const rowClasses =
  "flex items-center justify-between gap-2.5 border-b border-sky-soft/60 py-[0.5625rem] text-sm text-ink-soft last:border-b-0";

/**
 * Phone and tablet version of How it works (HomeR.dc.html, restyled for a richer mobile look).
 * A numbered stepper with a filling bar, a glass card with the active step's text and caption,
 * and an app-style window showing the finished state of each step.
 */
export function MobileSteps({ content, active, onSelect }: MobileStepsProps) {
  const activeStep = content.steps[active];

  return (
    <>
      <div role="tablist" aria-label={content.eyebrow} className="relative mt-7 grid grid-cols-3 gap-2">
        {/* Track joining the three step numbers */}
        <span aria-hidden="true" className="absolute inset-x-[16%] top-5 h-px bg-white/15" />

        {content.steps.map((step, index) => {
          const isActive = index === active;
          const isDone = index < active;
          return (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(index)}
              className="group relative flex min-w-0 cursor-pointer flex-col items-center text-center"
            >
              <span
                className={cn(
                  "relative flex size-10 items-center justify-center rounded-full font-mono text-[0.8125rem] font-medium transition-[background-color,box-shadow,color] duration-500",
                  isActive && "bg-brand text-white shadow-[0_0_0_0.3125rem_rgba(139,0,13,0.25),0_0.75rem_1.75rem_-0.5rem_rgba(221,43,76,0.7)]",
                  isDone && "bg-white text-brand",
                  !isActive && !isDone && "bg-[#15151B] text-white/55 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)]",
                )}
              >
                {isDone ? <Check aria-hidden="true" strokeWidth={3} className="size-4" /> : step.number}
              </span>
              <span className={cn("mt-2.5 block text-xs font-semibold transition-colors min-[360px]:text-[0.8125rem] min-[390px]:text-sm", isActive ? "text-white" : "text-white/55")}>
                {step.title}
              </span>
              <span className="mt-2 block h-0.5 w-12 overflow-hidden rounded-full bg-white/12">
                {isActive && <span className="block h-full origin-left animate-step-progress bg-brand-bright" />}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active step text. The key restarts the fade each time the step changes. */}
      <div
        key={`text-${active}`}
        className="relative mt-6 animate-fade-in overflow-hidden rounded-[1.25rem] bg-white/6 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] backdrop-blur-sm"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -top-4 right-3 font-mono text-[5.5rem] leading-none font-medium text-white/6">
          {activeStep.number}
        </span>
        <p className="relative text-[0.9375rem] leading-[1.65] text-white/82">{activeStep.description}</p>
        <p className="relative mt-4 inline-flex items-center gap-2 rounded-full bg-brand/25 px-3 py-1.5 text-xs font-medium text-white shadow-[inset_0_0_0_1px_rgba(221,43,76,0.45)]">
          <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-brand-bright" />
          {activeStep.caption}
        </p>
      </div>

      <div className="relative mt-5">
        {/* Red glow so the window stands out from the dark background */}
        <div aria-hidden="true" className="absolute inset-x-6 -bottom-4 top-10 rounded-[2rem] bg-brand/45 blur-3xl" />

        <div className="relative overflow-hidden rounded-[1.25rem] bg-[#121218] shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_1.75rem_3.5rem_-1.5rem_rgba(0,0,0,0.8)]">
          {/* Window bar with the step name and the sample data badge */}
          <div className="flex items-center gap-3 px-4 py-3">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2 rounded-full bg-white/25" />
              <span className="size-2 rounded-full bg-white/25" />
              <span className="size-2 rounded-full bg-white/25" />
            </span>
            <span className="min-w-0 flex-1 truncate font-mono text-xs text-white/60">
              {activeStep.number} · {activeStep.title}
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[0.6875rem] font-medium text-white/75">{content.panelBadge}</span>
          </div>

          <div key={`panel-${active}`} className="mx-1.5 mb-1.5 animate-fade-in rounded-[0.9375rem] bg-white p-4 text-ink">
            {active === 0 && <ConnectPanel content={content.connect} />}
            {active === 1 && <ConsolidatePanel content={content.consolidate} />}
            {active === 2 && <ReportPanel content={content.report} />}
          </div>
        </div>
      </div>
    </>
  );
}

function SuccessTick() {
  return (
    <span className="flex size-[0.9375rem] items-center justify-center rounded-full bg-success text-white">
      <Check aria-hidden="true" strokeWidth={3.5} className="size-2.5" />
    </span>
  );
}

function ConnectPanel({ content }: { content: HowItWorksContent["connect"] }) {
  const total = content.sources.length;
  return (
    <div>
      <ul>
        {content.sources.map((source) => (
          <li key={source} className={rowClasses}>
            {source}
            <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-success">
              <SuccessTick />
              {content.connectedLabel}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.8125rem] font-semibold text-success">
        {fillTemplate(content.progress, { done: total, total })}
      </p>
    </div>
  );
}

// The mobile card only has room for the first few entities
const MOBILE_ENTITY_COUNT = 4;

function ConsolidatePanel({ content }: { content: HowItWorksContent["consolidate"] }) {
  const total = content.entities.reduce((sum, entity) => sum + entity.balance, 0);
  const reconciled = content.statuses[content.statuses.length - 1];

  return (
    <div>
      <ul>
        {content.entities.slice(0, MOBILE_ENTITY_COUNT).map((entity) => (
          <li key={entity.name} className={rowClasses}>
            {entity.name}
            <span className="flex items-center gap-2.5">
              <span className="rounded-full bg-[#E8F5EE] px-2 py-[0.1875rem] text-xs font-semibold text-success">{reconciled}</span>
              <b className="font-semibold tabular-nums">${entity.balance.toFixed(1)}M</b>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 flex items-center justify-between rounded-xl bg-panel p-3">
        <span className="text-[0.8125rem] font-semibold">{content.total.label}</span>
        <b className="font-mono text-lg font-medium tracking-[-0.03em]">${total.toFixed(1)}M</b>
      </div>
    </div>
  );
}

// The mobile chart shows the most recent bars only
const MOBILE_BAR_COUNT = 5;

function ReportPanel({ content }: { content: HowItWorksContent["report"] }) {
  const { revenue, costOfSales, operatingExpenses } = content.financials;
  const expenses = costOfSales + operatingExpenses;
  const netProfit = revenue - expenses;
  const bars = content.chart.slice(-MOBILE_BAR_COUNT);

  return (
    <div>
      <div className="flex items-center justify-between">
        <b className="text-[0.9375rem] font-semibold">{content.title}</b>
        <span className="text-xs text-muted">{content.period}</span>
      </div>

      <div className="mt-3.5 flex h-27.5 items-end gap-2.5 border-b border-sky-soft px-1">
        {bars.map((value, index) => (
          <span
            key={index}
            className={cn("flex-1 rounded-t-md", index === bars.length - 1 ? "bg-sky-deep" : "bg-[#E4E4E9]")}
            style={{ height: `${value * 100}%` }}
          />
        ))}
      </div>

      <ul className="mt-1.5">
        <li className={rowClasses}>
          {content.labels.revenue}
          <b className="font-semibold tabular-nums">${revenue.toFixed(1)}M</b>
        </li>
        <li className={rowClasses}>
          {content.labels.expenses}
          <b className="font-semibold tabular-nums">${expenses.toFixed(1)}M</b>
        </li>
        <li className={rowClasses}>
          {content.labels.netProfit}
          <b className="font-semibold text-success tabular-nums">${netProfit.toFixed(1)}M</b>
        </li>
      </ul>
    </div>
  );
}
