import { FaqAccordion } from "@/components/sections/home/FaqAccordion";
import { FaqMoreLink } from "@/components/shared/FaqMoreLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudiesPageContent } from "@/types";

interface CaseStudiesFaqProps {
  faq: CaseStudiesPageContent["faq"];
  /** "detail" matches CaseStudy.dc.html spacing and desktop grid on single case study pages. */
  variant?: "index" | "detail";
}

/**
 * Case studies FAQ section.
 *
 * Phones stack the intro above the questions; tablets and desktop place them side by side.
 */
export function CaseStudiesFaq({ faq, variant = "index" }: CaseStudiesFaqProps) {
  const { eyebrow, title, subtitle, moreLink, items } = faq;
  const isDetail = variant === "detail";

  return (
    <section
      className={
        isDetail
          ? "bg-white pt-14 pb-10 lg:pt-28 lg:pb-24 [content-visibility:auto] [contain-intrinsic-size:auto_35rem]"
          : "bg-white py-14 lg:pt-0 lg:pb-28 [content-visibility:auto] [contain-intrinsic-size:auto_35rem]"
      }
    >
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <div
          className={
            isDetail
              ? "grid grid-cols-1 items-start gap-6 sm:grid-cols-[18.75rem_minmax(0,1fr)] sm:gap-x-12 sm:gap-y-5 lg:grid-cols-[27.5rem_minmax(0,1fr)] lg:gap-x-16"
              : "grid grid-cols-1 items-start gap-6 sm:grid-cols-[18.75rem_minmax(0,1fr)] sm:gap-x-12 sm:gap-y-5 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-x-24"
          }
        >
          {/* Intro Heading */}
          <div className="sm:row-1 lg:sticky lg:top-10">
            <Reveal>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>

              <h2 className="heading-section mt-3.5 lg:mt-[1.125rem] text-ink">
                {title}
              </h2>

              <p className="mt-4 font-sans text-base leading-[1.65] text-body">
                {subtitle}
              </p>
              <FaqMoreLink link={moreLink} />
            </Reveal>
          </div>

          {/* FAQ Accordion List */}
          <Reveal delay={150} className="w-full sm:col-start-2">
            <FaqAccordion items={items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
