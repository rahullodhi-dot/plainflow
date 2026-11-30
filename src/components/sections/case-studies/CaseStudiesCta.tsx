import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudiesPageContent } from "@/types";

interface CaseStudiesCtaProps {
  cta: CaseStudiesPageContent["cta"];
}

/**
 * Case studies bottom closing CTA banner card.
 *
 * Sourced directly from CaseStudies.dc.html:
 * Rounded banner card with local background photo, radial dark red aura,
 * bold title, and dual CTAs.
 */
export function CaseStudiesCta({ cta }: CaseStudiesCtaProps) {
  const { eyebrow, title, subtitle, primaryCta, secondaryCta } = cta;

  return (
    <section className="bg-white px-5 pt-0 pb-20 sm:px-8 sm:pb-24 lg:px-20 lg:pb-[7rem] [content-visibility:auto] [contain-intrinsic-size:auto_30rem]">
      <div className="mx-auto max-w-[90rem]">
        <Reveal>
          <div className="relative overflow-hidden contain-paint rounded-[1.75rem] px-6 py-16 text-center text-white shadow-[0_2.5rem_5rem_-2.75rem_rgba(10,10,14,0.75)] sm:px-12 sm:py-20 lg:px-20 lg:py-[5.5rem]">
            {/* Background photo */}
            <Image
              src="/images/solutions/cta-bg.webp"
              alt=""
              fill
              className="object-cover"
            />

            {/* Gradient & radial radiance overlays */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#08080C]/75 to-[#050508]/85"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(60%_120%_at_100%_0%,rgba(139,0,13,0.55),rgba(139,0,13,0)_70%)]"
            />

            {/* Foreground content */}
            <div className="relative z-10 mx-auto max-w-[44rem]">
              <div className="flex justify-center">
                <Eyebrow
                  dashes="start"
                  dashClassName="bg-brand-bright"
                  className="text-sky-soft"
                >
                  {eyebrow}
                </Eyebrow>
              </div>

              <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.14]">
                {title}
              </h2>

              <p className="mt-4 font-sans text-base leading-relaxed text-white/80 sm:text-lg">
                {subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <ButtonLink
                  href={primaryCta.href}
                  variant="primary"
                  shape="pill"
                  size="md"
                  withArrow
                >
                  {primaryCta.label}
                </ButtonLink>

                <ButtonLink
                  href={secondaryCta.href}
                  variant="secondary"
                  shape="pill"
                  size="md"
                  className="border-white/35 text-white hover:bg-white/10 hover:text-white"
                >
                  {secondaryCta.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
