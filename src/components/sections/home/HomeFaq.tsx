import Link from "next/link";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { homeFaqContent } from "@/data/home";

import { FaqAccordion } from "./FaqAccordion";

/**
 * Brand statement banner and FAQ section on the homepage.
 *
 * Consists of:
 * 1. "The name, explained" gradient banner strip.
 * 2. 2-column FAQ grid: sticky intro card on left, interactive accordion on right.
 *
 * All text content originates from src/data/home.ts (homeFaqContent).
 */
export function HomeFaq() {
  const { brandBand, eyebrow, title, subtitle, card, items } = homeFaqContent;

  return (
    <section id="faq" className="relative bg-white pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-[7rem] lg:pb-[7rem]">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        {/* Top: Brand Statement Band ("The name, explained") */}
        <Reveal>
          <div
            className="grid grid-cols-1 items-end gap-8 rounded-[1.75rem] p-8 text-[#111111] sm:p-12 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-16 lg:p-[4rem_4.5rem]"
            style={{
              background: "linear-gradient(135deg, #A9CBEA 0%, #4E9FD8 100%)",
            }}
          >
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#111111] uppercase">
                {brandBand.eyebrow}
              </p>
              <h2 className="mt-4.5 font-display text-3xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-4xl lg:text-[3.5rem] lg:leading-[1.08]">
                Plain is understanding.
                <br />
                Flow is action.
              </h2>
            </div>
            <p className="font-sans text-base leading-relaxed text-[#111111] sm:text-[1.0625rem]">
              {brandBand.description}
            </p>
          </div>
        </Reveal>

        {/* Bottom: FAQ 2-Column Grid */}
        <div className="mt-20 grid grid-cols-1 items-start gap-12 sm:mt-24 lg:mt-28 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-24">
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
