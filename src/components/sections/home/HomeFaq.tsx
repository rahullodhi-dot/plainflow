import { FaqSupportCard } from "@/components/shared/FaqSupportCard";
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
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-24">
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

              {/* Desktop: the support card sits under the intro */}
              <FaqSupportCard card={card} className="mt-8 hidden lg:block" />
            </Reveal>
          </div>

          {/* Right Column: FAQ Accordion List */}
          <Reveal delay={200} className="w-full">
            <FaqAccordion items={items} />
            {/* Phones and tablets: the support card closes the list instead */}
            <FaqSupportCard card={card} className="mt-5 lg:hidden" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

