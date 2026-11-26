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
 * Renders as a pure Server Component for maximum performance (0 KB client bundle).
 * Features a high-contrast dark atmosphere with glowing radial ambience,
 * line-staggered headline, dual CTAs, and a 6-card quick-jump anchor grid.
 */
export function SolutionsHero({ hero, useCases }: SolutionsHeroProps) {
  return (
    <section className="relative overflow-hidden contain-paint bg-ink pt-14 pb-20 text-white sm:pt-16 sm:pb-24 lg:pt-[4.5rem] lg:pb-[5.5rem]">
      {/* Bottom accent gradient strip */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-1.5 bg-gradient-to-r from-sky-soft to-sky"
      />

      {/* Radiant ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-72 -right-48 h-[56rem] w-[56rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.5),transparent)]"
      />

      {/* Dotted texture background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(169,203,234,0.18)_1px,transparent_1.2px)] [background-size:1.625rem_1.625rem] [mask-image:radial-gradient(60%_80%_at_20%_20%,#000,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_37.5rem] lg:gap-18">
          {/* Left Column: Heading and CTAs */}
          <Reveal immediate>
            <div>
              <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-soft">
                {hero.eyebrow}
              </Eyebrow>

              <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[4rem] lg:leading-[1.05]">
                <span className="block">{hero.title.line1}</span>
                <span className="block text-brand-bright">{hero.title.line2}</span>
                <span className="block text-brand-bright">{hero.title.line3}</span>
              </h1>

              <p className="mt-6 max-w-[32.5rem] font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                {hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink
                  href={hero.primaryCta.href}
                  variant="primary"
                  shape="pill"
                  size="md"
                  withArrow
                  className="h-13 px-6 text-[0.9375rem]"
                >
                  {hero.primaryCta.label}
                </ButtonLink>

                <ButtonLink
                  href={hero.secondaryCta.href}
                  variant="secondary"
                  shape="pill"
                  size="md"
                  className="h-13 border-white/35 px-6 text-[0.9375rem] text-white shadow-none hover:bg-white/10 hover:shadow-none before:hidden"
                >
                  {hero.secondaryCta.label}
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          {/* Right Column: "I need to solve…" quick-jump grid */}
          <Reveal immediate delay={100}>
            <div className="rounded-[1.625rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-md sm:p-7">
              <p className="mb-4 font-mono text-xs font-medium tracking-[0.08em] text-white/60 uppercase">
                {hero.quickSolveHeading}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {useCases.map((uc) => (
                  <a
                    key={uc.id}
                    href={`#${uc.id}`}
                    className="group grid grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] items-center gap-x-3 gap-y-1 rounded-[1.125rem] border border-sky-soft/20 bg-white/[0.05] p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-sky-soft/60 hover:bg-white/10"
                  >
                    <span className="row-span-2 font-mono text-xs font-medium text-sky-soft">
                      {uc.number}
                    </span>
                    <span className="font-sans text-sm font-semibold leading-tight text-white transition-colors group-hover:text-sky-soft">
                      {uc.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="row-span-2 flex justify-center text-brand-bright transition-transform duration-300 group-hover:translate-y-1"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </span>
                    <span className="col-start-2 text-xs leading-normal text-white/60">
                      {uc.shortDesc}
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
