import Link from "next/link";

import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { HomeFaqContent } from "@/types";
import { FounderNameText } from "@/components/shared/FounderNameText";

interface FaqSupportCardProps {
  card: HomeFaqContent["card"];
  className?: string;
}

/**
 * Dark "still have a question" card with a booking button and a link to every question.
 * Used beside the FAQ on the homepage and on Product & Solutions. On desktop it sits under
 * the FAQ intro; on phones and tablets the sections render it after the questions instead.
 */
export function FaqSupportCard({ card, className }: FaqSupportCardProps) {
  return (
    <div className={cn("rounded-[1.25rem] bg-ink p-6 text-white sm:p-6.5", className)}>
      <h3 className="font-display text-lg font-semibold sm:text-[1.1875rem]">{card.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/70"><FounderNameText text={card.description} /></p>

      <div className="mt-4.5 flex flex-wrap items-center gap-4.5">
        <ButtonLink href={card.buttonHref} variant="primary" shape="pill" size="sm" withArrow>
          {card.buttonLabel}
        </ButtonLink>

        <Link
          href={card.allQuestionsHref}
          className="text-sm font-semibold text-sky-soft transition-colors hover:text-white"
        >
          {card.allQuestionsLabel}
        </Link>
      </div>
    </div>
  );
}
