import { Fragment } from "react";

import { CountUp } from "@/components/ui/CountUp";
import { cn } from "@/lib/utils";
import type { HeroProofContent } from "@/types";

import { heroIcons } from "./heroIcons";

interface HeroProofStripProps {
  content: HeroProofContent;
  className?: string;
}

// Matches the prototype: the numbers start counting once the laptop has settled
const COUNT_DELAY_MS = 3200;

// Thin divider between cells: above each cell on phones, to the left from tablet up
const cellDivider =
  "border-t border-sky-soft/60 sm:border-t-0 sm:border-l lg:border-sky-soft";

/**
 * Trust strip under the hero (ProofStripD.dc.html on desktop, HomeR.dc.html on mobile).
 * Phones stack the three cells; tablet and desktop show them in one row.
 */
export function HeroProofStrip({ content, className }: HeroProofStripProps) {
  const lastStat = content.stats.length - 1;

  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 border-y border-sky-soft text-left text-ink",
        "sm:grid-cols-[1.9fr_1fr_1fr] lg:h-28 lg:w-320 lg:grid-cols-[1.6fr_1fr_1fr]",
        className,
      )}
    >
      {/* Counted stats, e.g. "36 entities, 8 countries, one report" */}
      <p className="flex items-center gap-3 py-4.5 text-[0.9375rem] font-semibold whitespace-nowrap sm:py-5.5 lg:gap-2.5 lg:py-0 lg:pr-10 lg:text-base">
        {content.stats.map((stat, index) => (
          <Fragment key={stat.label}>
            <CountUp
              value={stat.value}
              delay={COUNT_DELAY_MS}
              className={cn(
                "font-mono text-[1.625rem] leading-none font-medium tracking-[-0.03em] tabular-nums lg:text-[2rem]",
                index > 0 && "lg:ml-1.5",
              )}
            />
            <span>{stat.label}</span>
            {index === lastStat && <span className="lg:ml-1.5">{content.statsEnding}</span>}
          </Fragment>
        ))}
      </p>

      {/* Short claims with an icon, e.g. "Weeks to days" */}
      {content.claims.map((claim) => {
        const Icon = heroIcons[claim.icon];
        return (
          <p
            key={claim.text}
            className={cn(
              cellDivider,
              "flex items-center gap-3 py-4.5 text-[0.9375rem] font-semibold whitespace-nowrap",
              "sm:justify-center sm:px-3 sm:py-5.5 lg:justify-start lg:gap-3.5 lg:px-10 lg:py-0 lg:text-base",
            )}
          >
            <Icon aria-hidden="true" strokeWidth={1.6} className="size-6 flex-none text-brand lg:size-8" />
            <span>
              {claim.code && <span className="font-mono font-medium">{claim.code} </span>}
              {claim.text}
            </span>
          </p>
        );
      })}
    </div>
  );
}
