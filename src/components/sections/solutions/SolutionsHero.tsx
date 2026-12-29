import { ArrowDown } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { SolutionsPageContent } from "@/types";

interface SolutionsHeroProps {
  hero: SolutionsPageContent["hero"];
  useCases: SolutionsPageContent["useCases"];
}

/**
 * Solutions page hero with quick-solve navigation grid.
 *
 * Sits at the top of /product-and-solutions.
 * Renders as a pure Server Component for maximum performance.
 * Features a dark atmosphere with radial glow, dotted texture, headline,
 * customer stories CTA, and a 6-card quick-jump anchor grid.
 */
export function SolutionsHero({ hero, useCases }: SolutionsHeroProps) {
  return (
    <section className="relative overflow-hidden contain-paint bg-ink pt-10 pb-11 text-white sm:pt-10 sm:pb-11 lg:pt-[3.25rem] lg:pb-[3.625rem]">
      {/* Bottom accent gradient strip */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-1.25 bg-gradient-to-r from-sky-soft to-sky lg:h-1.5"
      />

      {/* Radiant ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-50 -right-55 h-[38.75rem] w-[38.75rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.5),transparent)] lg:-top-70 lg:-right-50 lg:h-[56.25rem] lg:w-[56.25rem]"
      />

      {/* Dotted texture background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden [background-image:radial-gradient(rgba(169,203,234,0.18)_0.0625rem,transparent_0.075rem)] [background-size:1.625rem_1.625rem] [mask-image:radial-gradient(60%_80%_at_20%_20%,#000,transparent_75%)] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,1fr)_37.5rem] lg:gap-18">
          {/* Left Column: Heading and CTA */}
          <Reveal immediate>
            <div>
              <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-soft">
                {hero.eyebrow}
              </Eyebrow>

              <h1 className="mt-4 font-display text-[2.375rem] leading-[1.06] font-semibold tracking-[-0.025em] text-white sm:text-[3.375rem] lg:mt-5.5 lg:text-[4rem] lg:leading-[1.05] lg:tracking-[-0.03em]">
                <span>{hero.title.line1}</span>{" "}
                <span className="text-brand-bright lg:block">{hero.title.line2}</span>{" "}
                <span className="text-brand-bright lg:block">{hero.title.line3}</span>
              </h1>

              <div className="mt-4 max-w-[35rem] space-y-3 font-sans text-base leading-[1.6] text-white/72 sm:text-[1.0625rem] lg:mt-6 lg:max-w-[32.5rem] lg:text-[1.0625rem]">
                {hero.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 hidden lg:mt-8 lg:flex lg:items-center lg:gap-3.5">
                <ButtonLink
                  href={hero.cta.href}
                  variant="secondary"
                  shape="pill"
                  size="md"
                  className="text-[0.9375rem] text-white shadow-[inset_0_0_0_0.09375rem_rgba(255,255,255,0.35)] before:hidden hover:bg-white/[0.08] hover:shadow-[inset_0_0_0_0.09375rem_rgba(255,255,255,0.55)]"
                >
                  {hero.cta.label}
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          {/* Right Column: "I need to solve…" quick-jump grid */}
          <Reveal immediate delay={100}>
            <div>
              <p className="mb-3 font-mono text-xs font-medium tracking-[0.08em] text-white/60 uppercase lg:mb-3.5">
                {hero.quickSolveHeading}
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                {useCases.map((uc) => (
                  <a
                    key={uc.id}
                    href={`#${uc.id}`}
                    className="group grid grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] items-center gap-x-3 gap-y-1 rounded-[1.125rem] bg-white/[0.05] p-3.5 text-left text-white shadow-[inset_0_0_0_0.0625rem_rgba(169,203,234,0.2)] transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:bg-white/10 hover:shadow-[inset_0_0_0_0.0625rem_rgba(169,203,234,0.55)] sm:p-4.5"
                  >
                    <span className="font-mono text-xs text-sky-soft">{uc.number}</span>
                    <span className="font-sans text-[0.9375rem] font-semibold leading-[1.3] text-white">
                      {uc.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex justify-center text-brand-bright transition-transform duration-500 ease-out-expo group-hover:translate-y-0.75"
                    >
                      <ArrowDown className="size-4" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
