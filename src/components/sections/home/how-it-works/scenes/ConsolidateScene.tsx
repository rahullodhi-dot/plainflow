import type { CSSProperties } from "react";

import { rem } from "@/lib/animation";
import { cn } from "@/lib/utils";
import type { HowItWorksContent } from "@/types";

import { ClockNumber } from "../ClockNumber";

interface ConsolidateSceneProps {
  content: HowItWorksContent["consolidate"];
}

/*
  Scene timing in seconds, from the prototype. Rows appear one after another, each moves
  through the four statuses, then all rows slide down into the consolidated total.
*/
const ROW = { firstTop: 76, pitch: 50 } as const;
const TOTAL_TOP = 394;
const COLLAPSE_AT = 5.3;
const TOTAL_AT = 5.6;

/** Second at which row `row` switches to status number `stage` (1 to 3). */
const statusAt = (row: number, stage: number) => 1.0 + 0.55 * row + 0.45 * (stage - 1);

/** Pill colours for each status, in order: waiting, mapped, FX applied, reconciled. */
const STATUS_STYLES = [
  "bg-[#FFF4DB] text-warning-text",
  "bg-[#EEF0F5] text-[#4A5366]",
  "bg-[#E8EDFD] text-[#3A55C8]",
  "bg-[#E3F4EC] text-success",
] as const;

// Entity, country, status and balance columns
const columns = "grid grid-cols-[12.125rem_9.125rem_7.125rem_1fr] items-center px-5";

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

/**
 * Step 2, Consolidate: entities line up, each one moves from Unmapped to Reconciled, then
 * they all fold into one consolidated total. Everything here is CSS animation except the
 * total, which counts up with the step clock. The total is the sum of the entity balances.
 */
export function ConsolidateScene({ content }: ConsolidateSceneProps) {
  const total = content.entities.reduce((sum, entity) => sum + entity.balance, 0);

  return (
    <>
      {/* Column headings, which fade out as the rows fold away */}
      <div className="absolute top-[2.875rem] left-9 w-[41.75rem] animate-fade-out" style={delay(COLLAPSE_AT)}>
        <div
          className={cn(columns, "animate-fade-in text-xs leading-none font-semibold tracking-[0.1em] text-[#8E8E96] uppercase [animation-duration:500ms]")}
        >
          <span>{content.columns.entity}</span>
          <span>{content.columns.country}</span>
          <span>{content.columns.status}</span>
          <span className="text-right">{content.columns.balance}</span>
        </div>
      </div>

      {content.entities.map((entity, row) => {
        const top = ROW.firstTop + ROW.pitch * row;
        return (
          // Outer layer folds the row into the total; inner layer handles its entrance
          <div
            key={entity.name}
            className="absolute left-9 w-[41.75rem] animate-collapse"
            style={{ top: rem(top), "--collapse-y": rem(TOTAL_TOP + 10 - top), ...delay(COLLAPSE_AT) } as CSSProperties}
          >
            <div
              className={cn(columns, "h-11 animate-fade-in rounded-xl border border-[#E7E7EA] bg-white [animation-duration:500ms]")}
              style={delay(0.15 + 0.1 * row)}
            >
              <span className="text-[0.9375rem] font-semibold text-ink">{entity.name}</span>
              <span className="text-sm font-medium text-muted">{entity.country}</span>

              {/* The four status pills are stacked; each later one fades in over the last */}
              <span className="relative h-6.5 w-[7.125rem]">
                {content.statuses.map((status, stage) => (
                  <span
                    key={status}
                    className={cn(
                      "absolute inset-0 flex items-center justify-center rounded-full text-[0.8125rem] font-semibold",
                      STATUS_STYLES[stage],
                      // A near-instant fade, so the label switches cleanly like the prototype
                      stage > 0 && "animate-fade-in [animation-duration:10ms]",
                    )}
                    style={stage > 0 ? delay(statusAt(row, stage)) : undefined}
                  >
                    {status}
                  </span>
                ))}
              </span>

              <span className="text-right text-[0.9375rem] font-semibold text-ink tabular-nums">${entity.balance.toFixed(1)}M</span>
            </div>
          </div>
        );
      })}

      {/* Consolidated total */}
      <div className="absolute top-[24.625rem] left-9 flex h-[4.375rem] w-[41.75rem] items-center justify-between rounded-2xl border border-[#E7E7EA] bg-white pr-5 pl-6.5">
        {/* Green border and accent bar fade in on top of the grey border */}
        <span aria-hidden="true" className="absolute inset-[-1px] animate-fade-in rounded-2xl border border-success [animation-duration:800ms]" style={delay(TOTAL_AT)} />
        {/* The bar is clipped by a box with the card's own corners, so it follows the curve */}
        <span aria-hidden="true" className="absolute inset-[-1px] overflow-hidden rounded-2xl">
          <span className="absolute inset-y-0 left-0 w-1.5 animate-fade-in bg-success [animation-duration:800ms]" style={delay(TOTAL_AT)} />
        </span>

        <div className="relative animate-brighten" style={delay(TOTAL_AT)}>
          <p className="text-base leading-none font-semibold text-ink">{content.total.label}</p>
          <p className="mt-2 text-[0.8125rem] leading-none font-medium text-muted">{content.total.note}</p>
        </div>

        <div className="relative flex flex-col items-end">
          <span className="animate-brighten [--dim:0.25]" style={delay(TOTAL_AT)}>
            <ClockNumber
              value={total}
              prefix="$"
              suffix="M"
              start={5.7}
              duration={1.1}
              className="font-mono text-[1.625rem] leading-none text-ink tabular-nums"
            />
          </span>
          <span className="mt-2 animate-fade-in text-xs leading-none font-semibold text-success [animation-duration:800ms]" style={delay(TOTAL_AT)}>
            {content.total.closedIn}
          </span>
        </div>
      </div>
    </>
  );
}
