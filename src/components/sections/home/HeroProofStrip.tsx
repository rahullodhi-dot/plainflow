import { cn } from "@/lib/utils";
import type { HeroProofContent } from "@/types";

import { heroIcons } from "./heroIcons";

interface HeroProofStripProps {
  content: HeroProofContent;
  className?: string;
}

// Thin divider between claims: above each one on phones, to the left from tablet up
const claimDivider =
  "border-t border-sky-soft/60 sm:border-t-0 sm:border-l lg:border-sky-soft";

/**
 * Trust strip under the hero (ProofStripD.dc.html on desktop, HomeR.dc.html on mobile).
 * Four claims with icons, then a line saying who Plainflow is for.
 * Phones stack everything; tablet and desktop show the claims in one row.
 */
export function HeroProofStrip({ content, className }: HeroProofStripProps) {
  return (
    <div
      className={cn(
        "w-full border-y border-sky-soft text-left text-ink lg:h-28 lg:w-320",
        className,
      )}
    >
      <ul className="grid grid-cols-1 sm:grid-cols-4 lg:h-17">
        {content.claims.map((claim, index) => {
          const Icon = heroIcons[claim.icon];
          return (
            <li
              key={claim.text}
              className={cn(
                "flex items-center gap-3 py-4.5 text-[0.9375rem] leading-[1.3] font-semibold",
                "sm:justify-center sm:px-2.5 sm:py-5 sm:text-sm",
                "lg:justify-start lg:px-6 lg:py-0 lg:text-[0.9375rem]",
                index > 0 ? claimDivider : "lg:pl-0",
              )}
            >
              <Icon aria-hidden="true" strokeWidth={1.6} className="size-6 flex-none text-brand lg:size-7" />
              <span>{claim.text}</span>
            </li>
          );
        })}
      </ul>

      <p
        className={cn(
          "border-t border-sky-soft/60 py-4.5 text-sm leading-[1.55] text-body",
          "sm:px-2.5 sm:py-4 sm:text-center",
          "lg:flex lg:h-10 lg:items-center lg:border-line lg:px-0 lg:py-0 lg:text-left",
        )}
      >
        {content.audience}
      </p>
    </div>
  );
}
