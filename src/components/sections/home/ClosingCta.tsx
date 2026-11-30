import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { closingCtaContent } from "@/data/home";

/**
 * Closing call-to-action section on the homepage.
 *
 * Sits directly above the footer.
 * Features a high-contrast dark atmosphere with brand red ambient radiance,
 * headline with highlighted red tag, dual CTAs, trust statement,
 * and a 4-pillar "Why Plainflow" frosted glass grid.
 *
 * All text and links come from src/data/home.ts (closingCtaContent).
 */
export function ClosingCta() {
  const {
    eyebrow,
    title,
    description,
    primaryCta,
    secondaryCta,
    trustStatement,
    pillarsEyebrow,
    pillars,
  } = closingCtaContent;

  return (
    <section
      id="contact"
      className="relative overflow-hidden contain-paint pt-24 pb-28 text-center text-white sm:pt-28 sm:pb-32 lg:pt-[6.5rem] lg:pb-[7.5rem]"
      style={{
        background:
          "radial-gradient(60% 70% at 80% 0%, rgba(139,0,13,0.42), rgba(139,0,13,0) 70%), radial-gradient(55% 65% at 0% 100%, rgba(139,0,13,0.24), rgba(78,159,216,0) 70%), linear-gradient(180deg, #0A0A0E, #050507)",
      }}
    >
      {/* Background imagery with contrast & brightness tuning */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-[3%] -left-[3%] h-[106%] w-[106%] opacity-45">
          <Image
            src="/images/closing-cta-bg.webp"
            alt=""
            fill
            className="object-cover contrast-[1.08] brightness-[0.78] grayscale-[0.3]"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 48% at 50% 32%, rgba(5,5,8,0.84), rgba(5,5,8,0.42) 72%), linear-gradient(180deg, rgba(5,5,8,0.6) 0%, rgba(5,5,8,0.12) 45%, rgba(5,5,8,0.88) 100%)",
          }}
        />
      </div>

      {/* Constellation dot grid SVG in top-right corner */}
      <svg
        aria-hidden="true"
        width="80"
        height="80"
        viewBox="0 0 100 100"
        className="pointer-events-none absolute top-9 right-12 z-10 hidden fill-white/75 lg:block"
      >
        <circle cx="88" cy="12" r="3" />
        <circle cx="68" cy="12" r="3" />
        <circle cx="48" cy="12" r="3" />
        <circle cx="28" cy="12" r="3" />
        <circle cx="8" cy="12" r="3" />
        <circle cx="88" cy="32" r="3" />
        <circle cx="68" cy="32" r="3" />
        <circle cx="48" cy="32" r="3" />
        <circle cx="28" cy="32" r="3" />
        <circle cx="88" cy="52" r="3" />
        <circle cx="68" cy="52" r="3" />
        <circle cx="48" cy="52" r="3" />
        <circle cx="88" cy="72" r="3" />
        <circle cx="68" cy="72" r="3" />
        <circle cx="88" cy="92" r="3" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          {/* Eyebrow */}
          <div className="flex justify-center">
            <Eyebrow
              dashes="both"
              dashClassName="bg-brand-bright"
              className="text-white/70"
            >
              {eyebrow}
            </Eyebrow>
          </div>

          {/* Headline */}
          <h2 className="mx-auto mt-5 max-w-[56.25rem] font-display text-4xl font-semibold tracking-[-0.015em] text-white sm:text-5xl lg:mt-5.5 lg:text-[3.25rem] lg:leading-[1.2]">
            {title.lead}{" "}
            <span className="inline-block rounded-[0.2em] border-t border-white/25 bg-brand px-3 py-0.5 text-white shadow-[0_10px_26px_-8px_rgba(179,18,30,0.7)]">
              {title.badge}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[38.75rem] font-sans text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>

          {/* Action CTAs */}
          <div className="mt-9.5 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink
              href={primaryCta.href}
              variant="primary"
              shape="pill"
              size="md"
              withArrow
              className="h-14 px-7.5 text-base shadow-[0_1.125rem_2.25rem_-0.75rem_rgba(179,18,30,0.7)]"
            >
              {primaryCta.label}
            </ButtonLink>

            <ButtonLink
              href={secondaryCta.href}
              variant="secondary"
              shape="pill"
              size="md"
              className="h-14 border-white/35 px-7.5 text-base text-white shadow-none hover:bg-white/10 hover:shadow-none before:hidden"
            >
              {secondaryCta.label}
            </ButtonLink>
          </div>

          {/* Trust points */}
          <p className="mt-8.5 font-sans text-sm text-white/60 sm:text-[0.9375rem]">
            {trustStatement}
          </p>
        </Reveal>

        {/* Why Plainflow 4-Pillar Grid */}
        <Reveal delay={200}>
          <p className="mt-16 mb-6.5 font-mono text-xs font-medium tracking-[0.08em] text-white/55 uppercase sm:mt-19">
            {pillarsEyebrow}
          </p>

          <div className="grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[1.25rem] border border-white/15 p-6.5 shadow-lg backdrop-blur-md sm:p-7"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 100%)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="mb-4.5 block h-0.5 w-7 bg-brand-bright"
                />
                <p className="font-sans text-lg font-semibold text-white">
                  {pillar.title}
                </p>
                <p className="mt-2.5 font-sans text-sm leading-relaxed text-white/70 sm:text-[0.9375rem]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
