import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { closingCtaContent } from "@/data/home";

/**
 * Closing call-to-action section on the homepage.
 *
 * Sits directly above the footer.
 * Dark background with soft brand red light, a headline with one word in a red box,
 * a short description and two calls to action (book a demo, or write to us).
 *
 * All text and links come from src/data/home.ts (closingCtaContent).
 */
export function ClosingCta() {
  const { eyebrow, title, description, primaryCta, secondaryCta } = closingCtaContent;

  return (
    <section
      id="contact"
      className="relative overflow-hidden contain-paint py-16 text-center text-white sm:py-20 lg:pt-21 lg:pb-24"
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

      {/* Phones and tablets: red glow rising behind the buttons and a fading dot grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-1 lg:hidden">
        <div className="absolute -bottom-24 left-1/2 h-64 w-[130%] -translate-x-1/2 rounded-full bg-brand/45 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1.2px)] bg-size-[1.375rem_1.375rem] mask-[radial-gradient(60%_50%_at_50%_30%,#000,transparent)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          {/* Eyebrow, only when the data has one */}
          {eyebrow && (
            <div className="mb-5 flex justify-center">
              <Eyebrow
                dashes="both"
                dashClassName="bg-brand-bright"
                className="text-white/70"
              >
                {eyebrow}
              </Eyebrow>
            </div>
          )}

          {/* Headline */}
          <h2 className="mx-auto max-w-250 font-display text-[2.5rem] leading-[1.15] font-semibold tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.14]">
            {title.lead}{" "}
            <span className="inline-block rounded-[0.2em] bg-brand px-[0.22em] pb-[0.06em] text-white shadow-[0_0.625rem_1.625rem_-0.5rem_rgba(179,18,30,0.7),inset_0_0.0625rem_0_rgba(255,255,255,0.25)]">
              {title.badge}
            </span>
            {title.end}
          </h2>

          <p className="mx-auto mt-4.5 max-w-190 font-sans text-base leading-relaxed text-white/75 sm:text-[1.0625rem]">
            {description}
          </p>

          {/* Action CTAs */}
          {/* Full width and stacked on phones, side by side from tablet up */}
          <div className="mx-auto mt-8 flex max-w-sm flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <ButtonLink
              href={primaryCta.href}
              variant="primary"
              shape="pill"
              size="md"
              withArrow
              className="min-h-14 px-7.5 text-base shadow-[0_1.125rem_2.25rem_-0.75rem_rgba(179,18,30,0.7)]"
            >
              {primaryCta.label}
            </ButtonLink>

            <ButtonLink
              href={secondaryCta.href}
              variant="secondary"
              shape="pill"
              size="md"
              className="min-h-14 px-7.5 text-base text-white shadow-[inset_0_0_0_0.09375rem_rgba(255,255,255,0.35)] backdrop-blur-sm max-sm:bg-white/6 hover:bg-white/10 hover:shadow-[inset_0_0_0_0.09375rem_rgba(255,255,255,0.7)] before:hidden"
            >
              {secondaryCta.label}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
