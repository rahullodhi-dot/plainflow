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
    <section className="bg-[#FAFAFB] py-20 sm:py-24 lg:py-28 [content-visibility:auto] [contain-intrinsic-size:auto_25rem]">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="text-center">
            <div className="flex justify-center">
              <Eyebrow dashes="both">{eyebrow}</Eyebrow>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {title}
            </h2>
          </div>
        </Reveal>

        {/* 3 Testimonial Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {quotes.map((q, idx) => {
            const isDark = idx === 1;

            return (
              <Reveal key={q.tag} delay={idx * 100}>
                <div
                  className={`flex h-full flex-col justify-between rounded-[1.5rem] p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 sm:p-9 ${
                    isDark
                      ? "bg-gradient-to-br from-[#1A1A1F] to-[#0A0A0B] text-white shadow-xl"
                      : "border border-sky-soft/60 bg-white text-ink"
                  }`}
                >
                  <div>
                    {/* Big quote mark & tag monogram */}
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-display text-5xl font-bold leading-none ${
                          isDark ? "text-brand-bright" : "text-brand"
                        }`}
                      >
                        “
                      </span>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                          isDark
                            ? "bg-brand/20 text-brand-bright"
                            : "bg-brand/10 text-brand"
                        }`}
                      >
                        {q.tag}
                      </span>
                    </div>

                    <p
                      className={`mt-6 font-display text-lg font-medium leading-relaxed tracking-[-0.01em] sm:text-xl ${
                        isDark ? "text-white" : "text-ink"
                      }`}
                    >
                      {q.quote}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-sky-soft/40 pt-4">
                    <p
                      className={`font-sans text-sm font-semibold ${
                        isDark ? "text-white" : "text-ink"
                      }`}
                    >
                      {q.speaker}
                    </p>
                    <p
                      className={`mt-0.5 font-mono text-xs ${
                        isDark ? "text-white/60" : "text-body"
                      }`}
                    >
                      {q.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
