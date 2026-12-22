import Link from "next/link";

import { FaqAccordion } from "@/components/sections/home/FaqAccordion";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CfoGuidesPageContent } from "@/types";
import { FounderNameText } from "@/components/shared/FounderNameText";

interface CfoFaqProps {
  faq: CfoGuidesPageContent["faq"];
}

/**
 * CFO Guides FAQ section.
 *
 * 2-column layout:
 * - Left column: sticky title, description, and direct contact card with Naveen.
 * - Right column: interactive accordion with 5 CFO guide questions.
 */
export function CfoFaq({ faq }: CfoFaqProps) {
  const { eyebrow, title, subtitle, card, items } = faq;

  return (
    <section className="bg-white pt-10 pb-24 sm:pt-14 sm:pb-28 lg:pt-16 lg:pb-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-24">
          {/* Left Column: Sticky Intro & Support Card */}
          <div className="lg:sticky lg:top-12">
            <Reveal>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>

              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:mt-4.5 lg:text-[2.75rem] lg:leading-[1.12]">
                {title}
              </h2>

              <p className="mt-4 font-sans text-base leading-relaxed text-body sm:text-[1.0625rem]">
                {subtitle}
              </p>

              {/* Support Card */}
              <div className="mt-8 rounded-[1.25rem] bg-ink p-6 text-white sm:p-6.5">
                <h3 className="font-display text-lg font-semibold sm:text-[1.1875rem]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  <FounderNameText text={card.description} />
                </p>

                <div className="mt-4.5 flex flex-wrap items-center gap-4.5">
                  <ButtonLink
                    href={card.buttonHref}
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
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: FAQ Accordion List */}
          <Reveal delay={150} className="w-full">
            <FaqAccordion items={items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
