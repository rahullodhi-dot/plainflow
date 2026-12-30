import { FaqAccordion } from "@/components/sections/home/FaqAccordion";
import { FaqMoreLink } from "@/components/shared/FaqMoreLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CfoGuidesPageContent } from "@/types";

interface CfoFaqProps {
  faq: CfoGuidesPageContent["faq"];
}

/**
 * CFO Guides FAQ section.
 *
 * 2-column layout:
 * - Left column: sticky title, description and a link to every question.
 * - Right column: interactive accordion with three questions about the guides.
 */
export function CfoFaq({ faq }: CfoFaqProps) {
  const { eyebrow, title, subtitle, moreLink, items } = faq;

  return (
    <section className="bg-white pt-10 pb-24 sm:pt-14 sm:pb-28 lg:pt-16 lg:pb-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-24">
          {/* Left Column: Sticky Intro */}
          <div className="lg:sticky lg:top-12">
            <Reveal>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>

              <h2 className="heading-section mt-4 text-ink lg:mt-4.5">
                {title}
              </h2>

              <p className="mt-4 font-sans text-base leading-relaxed text-body">
                {subtitle}
              </p>
              <FaqMoreLink link={moreLink} />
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
