import { cn } from "@/lib/utils";
import type { HeroProofContent } from "@/types";

import { heroIcons } from "./heroIcons";

interface HeroProofStripProps {
  content: HeroProofContent;
  className?: string;
}

// Thin divider to the left of each claim from tablet up. Phones show separate cards instead.
const claimDivider = "sm:border-l sm:border-sky-soft/60 lg:border-sky-soft";

/**
 * Trust strip under the hero (ProofStripD.dc.html on desktop, HomeR.dc.html on mobile).
 * Four claims with icons, then a line saying who Plainflow is for.
 * Phones show the claims as a two by two grid of small cards; tablet and desktop show them in one row.
 */
export function HeroProofStrip({ content, className }: HeroProofStripProps) {
  return (
    <div
      className={cn(
        "w-full text-left text-ink sm:border-y sm:border-sky-soft lg:h-28 lg:w-320",
        className,
      )}
    >
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-0 lg:h-17">
        {content.claims.map((claim, index) => {
          const Icon = heroIcons[claim.icon];
          return (
            <li
              key={claim.text}
              className={cn(
                // Phones: a small white card with the icon on top
                "flex flex-col items-start gap-2.5 rounded-2xl bg-white/85 p-3.5 text-[0.8125rem] leading-[1.3] font-semibold",
                "shadow-[0_0_0_1px_#E7E7EA,0_0.75rem_1.5rem_-1.25rem_rgba(10,10,11,0.35)]",
                "sm:flex-row sm:items-center sm:justify-center sm:gap-3 sm:rounded-none sm:bg-transparent sm:px-2.5 sm:py-5 sm:text-sm sm:shadow-none",
                "lg:justify-start lg:px-6 lg:py-0 lg:text-[0.9375rem]",
                index > 0 ? claimDivider : "lg:pl-0",
              )}
            >
              <span className="flex size-9 flex-none items-center justify-center rounded-xl bg-brand/8 sm:size-auto sm:bg-transparent">
                <Icon aria-hidden="true" strokeWidth={1.6} className="size-5 text-brand sm:size-6 lg:size-7" />
              </span>
              <span>{claim.text}</span>
            </li>
          );
        })}
      </ul>

      <p
        className={cn(
          "mt-4 px-1 text-center text-sm leading-[1.55] text-body",
          "sm:mt-0 sm:border-t sm:border-sky-soft/60 sm:px-2.5 sm:py-4 sm:text-center",
          "lg:flex lg:h-10 lg:items-center lg:border-line lg:px-0 lg:py-0 lg:text-left",
        )}
      >
        {content.audience}
      </p>
    </div>
  );
}
