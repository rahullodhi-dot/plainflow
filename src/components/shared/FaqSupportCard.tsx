import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FounderNameText } from "@/components/shared/FounderNameText";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { HomeFaqContent } from "@/types";

interface FaqSupportCardProps {
  card: HomeFaqContent["card"];
  className?: string;
}

/**
 * Dark support card with a booking button and/or a link to every question.
 * Used beside the FAQ on the homepage and on Product & Solutions. On desktop it sits under
 * the FAQ intro; on phones and tablets the sections render it after the questions instead.
 */
export function FaqSupportCard({ card, className }: FaqSupportCardProps) {
  const hasPrimaryButton = Boolean(card.buttonLabel && card.buttonHref);

  return (
    <div className={cn("rounded-[1.25rem] bg-ink p-6 text-white sm:p-6.5", className)}>
      <h3 className="font-display text-lg font-semibold sm:text-[1.1875rem]">{card.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/70">
        <FounderNameText text={card.description} />
      </p>

      <div className="mt-4.5 flex flex-wrap items-center gap-4.5">
        {hasPrimaryButton ? (
          <>
            <ButtonLink
              href={card.buttonHref!}
              variant="primary"
              shape="pill"
              size="sm"
              withArrow
            >
              {card.buttonLabel}
            </ButtonLink>

            <Link
              href={card.allQuestionsHref}
              className="text-sm font-semibold text-sky-soft transition-colors hover:text-white"
            >
              {card.allQuestionsLabel}
            </Link>
          </>
        ) : (
          <Link
            href={card.allQuestionsHref}
            className="group inline-flex h-[2.875rem] items-center gap-2 rounded-full px-5.5 font-sans text-sm font-semibold text-white shadow-[inset_0_0_0_0.09375rem_rgba(169,203,234,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-soft/15 hover:shadow-[inset_0_0_0_0.09375rem_var(--color-sky-soft)]"
          >
            <span>{card.allQuestionsLabel}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        )}
      </div>
    </div>
  );
}
