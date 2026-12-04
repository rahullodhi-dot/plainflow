import Link from "next/link";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { homeFaqContent } from "@/data/home";

import { FaqAccordion } from "./FaqAccordion";

/**
 * FAQ section on the homepage: sticky intro card on the left, accordion on the right.
 *
 * All text content originates from src/data/home.ts (homeFaqContent).
 */
export function HomeFaq() {
  const { eyebrow, title, subtitle, card, items } = homeFaqContent;

  return (
    <section id="faq" className="relative bg-white py-14 sm:py-20 lg:py-14">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        {/* FAQ 2-column grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-24">
          {/* Left Column: Sticky Intro & Support Card */}
          <div className="lg:sticky lg:top-12">
            <Reveal delay={100}>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>

              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:mt-4.5 lg:text-[2.75rem] lg:leading-[1.12]">
                {title}
              </h2>

              <p className="mt-4 font-sans text-base leading-relaxed text-body sm:text-[1.0625rem]">
                {subtitle}
              </p>

              {/* Still have a question? card */}
              <div className="mt-8 rounded-[1.25rem] bg-ink p-6 text-white sm:p-6.5">
                <h3 className="font-display text-lg font-semibold sm:text-[1.1875rem]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  {card.description}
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
          <Reveal delay={200} className="w-full">
            <FaqAccordion items={items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
