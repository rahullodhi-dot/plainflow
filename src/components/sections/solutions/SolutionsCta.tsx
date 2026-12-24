import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { SolutionsPageContent } from "@/types";

interface SolutionsCtaProps {
  cta: SolutionsPageContent["cta"];
}

/**
 * Solutions bottom closing CTA banner card.
 *
 * Sits at the bottom of /solutions above the footer.
 * Matches prototype layout: contained rounded banner card with dark overlay,
 * radial red background glow, background image, and dual CTAs.
 */
export function SolutionsCta({ cta }: SolutionsCtaProps) {
  return (
    <section className="bg-white px-5 pt-0 pb-20 sm:px-8 sm:pb-24 lg:px-20 lg:pb-[7rem]">
      <div className="mx-auto max-w-[90rem]">
        <Reveal>
          <div className="relative overflow-hidden contain-paint rounded-[1.75rem] px-6 py-16 text-center text-white shadow-[0_2.5rem_5rem_-2.75rem_rgba(10,10,14,0.75)] sm:px-12 sm:py-20 lg:px-20 lg:py-[5.5rem]">
            {/* Background photo */}
            <Image
              src="/images/solutions/cta-bg.jpg"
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
            <div className="relative z-10 mx-auto max-w-[42rem]">
              <div className="flex justify-center">
                <Eyebrow
                  dashes="start"
                  dashClassName="bg-brand-bright"
                  className="text-sky-soft"
                >
                  {cta.eyebrow}
                </Eyebrow>
              </div>

              <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]">
                {cta.title}
              </h2>

              <p className="mt-5 font-sans text-base leading-relaxed text-white/80 sm:text-lg">
                {cta.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <ButtonLink
                  href={cta.primaryCta.href}
                  variant="primary"
                  shape="pill"
                  size="md"
                  withArrow
                >
                  {cta.primaryCta.label}
                </ButtonLink>

                {cta.secondaryCta && (
                  <ButtonLink
                    href={cta.secondaryCta.href}
                    variant="secondary"
                    shape="pill"
                    size="md"
                    className="border-white/35 text-white hover:bg-white/10 hover:text-white"
                  >
                    {cta.secondaryCta.label}
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
