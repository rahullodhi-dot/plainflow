import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudiesPageContent } from "@/types";

interface CaseStudiesCtaProps {
  cta: CaseStudiesPageContent["cta"];
  /** "detail" matches CaseStudy.dc.html and CaseStudyR.dc.html on single case study pages. */
  variant?: "index" | "detail";
}

/**
 * Case studies bottom closing CTA banner card.
 *
 * Sourced directly from CaseStudies.dc.html / CaseStudiesR.dc.html (variant="index")
 * and CaseStudy.dc.html / CaseStudyR.dc.html (variant="detail").
 */
export function CaseStudiesCta({ cta, variant = "index" }: CaseStudiesCtaProps) {
  const { eyebrow, title, subtitle, primaryCta, secondaryCta } = cta;
  const isDetail = variant === "detail";

  if (isDetail) {
    return (
      <section className="bg-white px-5 pt-0 pb-12 sm:px-10 lg:px-20 lg:pb-24 [content-visibility:auto] [contain-intrinsic-size:auto_30rem]">
        <div className="mx-auto max-w-[60rem] lg:max-w-[90rem]">
          <Reveal>
            <div className="relative overflow-hidden contain-paint rounded-3xl px-[1.375rem] py-14 text-center text-white lg:rounded-[2rem] lg:px-15 lg:py-[6.875rem] lg:shadow-[0_2.5rem_5rem_-2.5rem_rgba(10,10,14,0.6)]">
              {/* Background photo */}
              <Image
                src="/images/case-studies/real-estate-fund.jpg"
                alt=""
                fill
                className="object-cover"
              />

              {/* Gradient overlay matching CaseStudy.dc.html / CaseStudyR.dc.html */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(110deg,rgba(18,18,20,0.9),rgba(28,28,30,0.82)_55%,rgba(110,10,25,0.7))]"
              />

              {/* Foreground content */}
              <div className="relative z-10">
                <div className="flex justify-center">
                  <Eyebrow
                    dashes="start"
                    dashClassName="hidden lg:block bg-sky"
                    className="text-white"
                  >
                    {eyebrow}
                  </Eyebrow>
                </div>

                <h2 className="heading-section mt-4 text-white lg:mt-[1.375rem]">
                  {title}
                </h2>

                <p className="mx-auto mt-3.5 max-w-[37.5rem] font-sans text-note leading-[1.6] text-white/85 lg:mt-5 lg:text-lg">
                  {subtitle}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:mt-9 lg:gap-3.5">
                  <ButtonLink href={primaryCta.href} shape="pill" withArrow>
                    {primaryCta.label}
                  </ButtonLink>
                  <ButtonLink
                    href={secondaryCta.href}
                    variant="secondary"
                    shape="pill"
                    className="text-white shadow-[inset_0_0_0_0.09375rem_rgba(255,255,255,0.4)] hover:text-ink hover:shadow-none"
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

  return (
    <section className="bg-white px-5 pt-0 pb-16 sm:px-10 lg:px-20 lg:pb-28 [content-visibility:auto] [contain-intrinsic-size:auto_30rem]">
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem]">
        <Reveal>
          <div className="relative overflow-hidden contain-paint rounded-3xl lg:rounded-[1.75rem] px-[1.375rem] py-12 text-center text-white shadow-[0_2.5rem_5rem_-2.75rem_rgba(10,10,14,0.75)] sm:px-12 sm:py-[4.5rem] lg:px-20 lg:py-24">
            {/* Background photo */}
            <Image
              src="/images/case-studies/closing-cta.jpg"
              alt=""
              fill
              className="object-cover"
            />

            {/* Gradient & radial radiance overlays */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#08080C]/72 to-[#050508]/86"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(60%_120%_at_100%_0%,rgba(139,0,13,0.55),rgba(139,0,13,0)_70%)]"
            />

            {/* Foreground content */}
            <div className="relative z-10 mx-auto max-w-[47.5rem]">
              <div className="flex justify-center">
                <Eyebrow
                  dashes="start"
                  dashClassName="bg-brand-bright"
                  className="text-sky-soft lg:text-white/75"
                >
                  {eyebrow}
                </Eyebrow>
              </div>

              <h2 className="heading-section mx-auto mt-4 lg:mt-5 max-w-[32.5rem] lg:max-w-[47.5rem] text-white">
                {title}
              </h2>

              <p className="mx-auto mt-3.5 lg:mt-[1.125rem] max-w-[27.5rem] lg:max-w-[35rem] font-sans text-base leading-[1.6] text-white/75 lg:text-[1.0625rem]">
                {subtitle}
              </p>

              <div className="mt-7 lg:mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center lg:gap-3.5">
                <ButtonLink href={primaryCta.href} shape="pill" withArrow>
                  {primaryCta.label}
                </ButtonLink>
                <ButtonLink
                  href={secondaryCta.href}
                  variant="secondary"
                  shape="pill"
                  className="text-white shadow-[inset_0_0_0_0.09375rem_rgba(255,255,255,0.4)] hover:text-ink hover:shadow-none"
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
