import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudiesPageContent } from "@/types";

interface CaseStudiesQuotesProps {
  testimonials: CaseStudiesPageContent["testimonials"];
}

/**
 * Customer Quote Cards section on /case-studies.
 *
 * Sourced directly from CaseStudies.dc.html (.tq / .tq-d):
 * Alternating cards where the center card features a high-contrast dark gradient style.
 */
export function CaseStudiesQuotes({ testimonials }: CaseStudiesQuotesProps) {
  const { eyebrow, title, quotes } = testimonials;

  return (
    <section className="bg-white pb-16 lg:pb-32 [content-visibility:auto] [contain-intrinsic-size:auto_25rem]">
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <Reveal>
          <div className="mb-6 lg:mb-10">
            <Eyebrow dashes="start">{eyebrow}</Eyebrow>
            <h2 className="mt-4 lg:mt-[1.125rem] font-display text-[1.875rem] font-semibold leading-[1.16] tracking-[-0.02em] text-ink sm:text-[2.375rem] lg:text-[2.75rem] lg:leading-[1.12]">
              {title}
            </h2>
            <p className="mt-2.5 font-mono text-xs tracking-[0.08em] text-[#6B6B74] uppercase lg:hidden">
              Swipe for more →
            </p>
          </div>
        </Reveal>

        {/* Testimonial Cards: horizontal snap carousel on mobile/tablet, 3-col grid on desktop */}
        <div className="-mx-5 px-5 pb-[1.125rem] grid grid-flow-col auto-cols-[84%] gap-3.5 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-10 sm:px-10 sm:auto-cols-[44%] lg:mx-0 lg:px-0 lg:pb-0 lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-3 lg:gap-6 lg:overflow-visible">
          {quotes.map((q, idx) => {
            const isDark = idx === 1;

            return (
              <Reveal key={q.tag} delay={idx * 100} className="snap-start h-full">
                <figure
                  className={`flex h-full flex-col justify-between gap-7 lg:gap-10 rounded-[1.25rem] lg:rounded-3xl p-[1.75rem_1.5rem_1.5rem] lg:p-[2.25rem_2.125rem_1.875rem] transition-all duration-500 hover:-translate-y-1.5 ${
                    isDark
                      ? "bg-gradient-to-br from-[#1A1A1F] to-[#0A0A0B] text-white lg:shadow-[0_2.5rem_4.375rem_-2.5rem_rgba(10,10,14,0.7)]"
                      : "bg-[#F7F7F8] text-ink shadow-[inset_0_0_0_1px_#EDEDEF] hover:shadow-[inset_0_0_0_1px_#EDEDEF,0_1.875rem_3.75rem_-2.5rem_rgba(10,10,11,0.4)]"
                  }`}
                >
                  <blockquote>
                    <span
                      aria-hidden="true"
                      className={`inline-block font-display text-[3.5rem] lg:text-[4rem] leading-[0.6] ${
                        isDark ? "text-brand-bright" : "text-brand"
                      }`}
                    >
                      “
                    </span>
                    <p
                      className={`mt-3.5 lg:mt-[1.125rem] font-display text-[1.3125rem] sm:text-lg lg:text-2xl font-medium leading-[1.38] tracking-[-0.01em] ${
                        isDark ? "text-white" : "text-ink"
                      }`}
                    >
                      {q.quote}
                    </p>
                  </blockquote>

                  <figcaption className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-[2.375rem] w-[2.375rem] lg:h-10 lg:w-10 flex-none items-center justify-center rounded-full font-mono text-xs font-semibold ${
                        isDark
                          ? "bg-[#DD2B4C]/16 text-brand-bright"
                          : "bg-[#F5E6E7] text-brand"
                      }`}
                    >
                      {q.tag}
                    </span>
                    <div>
                      <p
                        className={`font-sans text-[0.9375rem] font-semibold ${
                          isDark ? "text-white" : "text-ink"
                        }`}
                      >
                        {q.speaker}
                      </p>
                      <p
                        className={`mt-0.5 font-sans text-[0.8125rem] ${
                          isDark ? "text-white/65" : "text-[#6B6B74]"
                        }`}
                      >
                        {q.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
