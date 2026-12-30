import { FaqMoreLink } from "@/components/shared/FaqMoreLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { homeFaqContent } from "@/data/home";

import { FaqAccordion } from "./FaqAccordion";

/**
 * FAQ section on the homepage: sticky intro on the left, accordion on the right.
 *
 * All text content originates from src/data/home.ts (homeFaqContent).
 */
export function HomeFaq() {
  const { eyebrow, title, subtitle, moreLink, items } = homeFaqContent;

  return (
    <section id="faq" className="relative bg-white pt-14 pb-10 sm:pt-20 lg:pt-14 lg:pb-12">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        {/* FAQ 2-column grid */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-24">
          {/* Left Column: Sticky Intro */}
          <div className="lg:sticky lg:top-12">
            <Reveal delay={100}>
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
          <Reveal delay={200} className="w-full">
            <FaqAccordion items={items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

