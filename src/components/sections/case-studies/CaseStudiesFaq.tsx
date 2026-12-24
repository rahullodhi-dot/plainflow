import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FaqAccordion } from "@/components/sections/home/FaqAccordion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudiesPageContent } from "@/types";
import { FounderNameText } from "@/components/shared/FounderNameText";

interface CaseStudiesFaqProps {
  faq: CaseStudiesPageContent["faq"];
  /** "detail" matches CaseStudy.dc.html spacing and desktop grid on single case study pages. */
  variant?: "index" | "detail";
}

/**
 * Case studies FAQ section.
 *
 * Mobile: Intro -> FAQ list -> Dark support card (per CaseStudiesR.dc.html & CaseStudyR.dc.html).
 * Tablet/Desktop: Intro & Support card in column 1, FAQ accordion in column 2.
 */
export function CaseStudiesFaq({ faq, variant = "index" }: CaseStudiesFaqProps) {
  const { eyebrow, title, subtitle, card, items } = faq;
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

              <h2 className="mt-3.5 lg:mt-[1.125rem] font-display text-[1.875rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>

              <p className="mt-4 font-sans text-base leading-[1.65] text-[#4A4A52]">
                {subtitle}
              </p>
            </Reveal>
          </div>

          {/* FAQ Accordion List (appears before dark card on mobile, right col on sm+/lg+) */}
          <Reveal delay={150} className="w-full sm:col-start-2 sm:row-start-1 sm:row-span-2">
            <FaqAccordion items={items} />
          </Reveal>

          {/* Support Card (appears after FAQ list on mobile, below intro in col 1 on sm+/lg+) */}
          <div className="sm:col-start-1 sm:row-start-2 sm:self-start">
            <div className="mt-2 sm:mt-0 lg:mt-8 rounded-[1.25rem] bg-ink p-[1.5rem_1.625rem] text-white">
              <h3 className="font-display text-[1.1875rem] font-semibold">
                {card.title}
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-white/70">
                <FounderNameText text={card.description} />
              </p>

              <div className="mt-[1.125rem] flex flex-wrap items-center gap-[1.125rem]">
                {isDetail && (
                  <Link
                    href={card.buttonHref}
                    className="inline-flex h-[2.875rem] items-center justify-center gap-2.5 rounded-[0.875rem] lg:rounded-full bg-brand px-6 font-sans text-sm font-semibold text-white shadow-[0_14px_28px_-14px_rgba(179,18,30,0.75)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
                  >
                    <span>{card.buttonLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}

                <Link
                  href={card.allQuestionsHref}
                  className={`text-sm font-semibold transition-colors hover:text-white ${
                    isDetail ? "text-sky-soft" : "inline-flex items-center gap-2 text-white"
                  }`}
                >
                  {card.allQuestionsLabel}
                  {!isDetail && <ArrowRight className="inline h-4 w-4" />}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
