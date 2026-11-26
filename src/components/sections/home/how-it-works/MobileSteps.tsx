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
 * Phone and tablet version of How it works (HomeR.dc.html): three tabs with a filling bar,
 * the step description, and a simple white panel showing the finished state of each step.
 */
export function MobileSteps({ content, active, onSelect }: MobileStepsProps) {
  return (
    <>
      <div role="tablist" aria-label={content.eyebrow} className="mt-6 flex gap-2">
        {content.steps.map((step, index) => {
          const isActive = index === active;
          return (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(index)}
              className={cn(
                "block min-w-0 flex-1 cursor-pointer rounded-[0.875rem] p-3 text-left transition-colors duration-300 sm:px-4.5 sm:py-4",
                isActive ? "bg-white text-ink" : "bg-white/6 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]",
              )}
            >
              <span className={cn("block text-xs font-semibold tracking-[0.1em]", isActive ? "text-brand" : "text-white/55")}>
                {step.number}
              </span>
              <span className="mt-1 block truncate text-[0.9375rem] font-semibold">{step.title}</span>
              <span className={cn("mt-3 block h-[0.1875rem] overflow-hidden rounded-[0.1875rem]", isActive ? "bg-surface-strong" : "bg-white/12")}>
                {isActive && <span className="block h-full origin-left animate-step-progress bg-brand" />}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-4.5 text-base leading-[1.6] text-white/80">{content.steps[active].description}</p>

      <div className="mt-5.5 rounded-[1.25rem] bg-white/6 p-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]">
        <div className="rounded-[0.9375rem] bg-white p-4 text-ink">
          {active === 0 && <ConnectPanel content={content.connect} />}
          {active === 1 && <ConsolidatePanel content={content.consolidate} />}
          {active === 2 && <ReportPanel content={content.report} />}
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
            className={cn("flex-1 rounded-t-md", index === bars.length - 1 ? "bg-brand" : "bg-[#E4E4E9]")}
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
