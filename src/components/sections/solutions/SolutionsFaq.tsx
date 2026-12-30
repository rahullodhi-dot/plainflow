import { FaqAccordion } from "@/components/sections/home/FaqAccordion";
import { FaqMoreLink } from "@/components/shared/FaqMoreLink";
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
 * - Left column: sticky title, description and a link to /faq.
 * - Right column: interactive accordion with three product questions.
 */
export function SolutionsFaq({ faq }: SolutionsFaqProps) {
  return (
    <section className="relative bg-white pt-14 pb-14 sm:pt-20 sm:pb-20 lg:pt-[7rem] lg:pb-[7rem]">
      <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-[18.75rem_minmax(0,1fr)] sm:gap-x-12 sm:gap-y-5 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-x-24">
          {/* Left Column: Sticky Intro */}
          <div className="sm:row-1 lg:sticky lg:top-10">
            <Reveal>
              <Eyebrow dashes="start">{faq.eyebrow}</Eyebrow>

              <h2 className="heading-section mt-3.5 text-ink lg:mt-4.5">
                {faq.title}
              </h2>

              <p className="mt-4 font-sans text-base leading-relaxed text-body">
                {faq.subtitle}
              </p>
              <FaqMoreLink link={faq.moreLink} />
            </Reveal>
          </div>

          {/* Right Column: FAQ Accordion List */}
          <Reveal delay={150} className="w-full sm:col-start-2">
            <FaqAccordion items={faq.items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
