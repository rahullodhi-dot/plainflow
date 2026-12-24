import { FaqAccordion } from "@/components/sections/home/FaqAccordion";
import { FaqSupportCard } from "@/components/shared/FaqSupportCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { SolutionsPageContent } from "@/types";

interface SolutionsFaqProps {
  faq: SolutionsPageContent["faq"];
}

/**
 * Solutions page FAQ section.
 *
 * 2-column layout on tablet and desktop:
 * - Left column: sticky title, description, and direct link card to /faq.
 * - Right column: interactive accordion with 6 solutions questions.
 */
export function SolutionsFaq({ faq }: SolutionsFaqProps) {
  return (
    <section className="relative bg-white pt-14 pb-14 sm:pt-20 sm:pb-20 lg:pt-[7rem] lg:pb-[7rem]">
      <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-[18.75rem_minmax(0,1fr)] sm:gap-x-12 sm:gap-y-5 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-x-24">
          {/* Left Column: Sticky Intro & Desktop Support Card */}
          <div className="sm:row-1 lg:sticky lg:top-10">
            <Reveal>
              <Eyebrow dashes="start">{faq.eyebrow}</Eyebrow>

              <h2 className="mt-3.5 font-display text-[1.875rem] font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:mt-4.5 lg:text-[2.75rem] lg:leading-[1.12]">
                {faq.title}
              </h2>

              <p className="mt-4 font-sans text-base leading-relaxed text-body sm:text-[1.0625rem]">
                {faq.subtitle}
              </p>

              {/* Desktop: the support card sits under the intro */}
              <FaqSupportCard card={faq.card} className="mt-8 hidden lg:block" />
            </Reveal>
          </div>

          {/* Right Column: FAQ Accordion List */}
          <Reveal delay={150} className="w-full sm:col-start-2 sm:row-start-1 sm:row-span-2">
            <FaqAccordion items={faq.items} />
          </Reveal>

          {/* Phones and tablets: below questions on phones, column 1 row 2 on tablets */}
          <FaqSupportCard
            card={faq.card}
            className="sm:col-start-1 sm:row-start-2 sm:self-start lg:hidden"
          />
        </div>
      </div>
    </section>
  );
}
