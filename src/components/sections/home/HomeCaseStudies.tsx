import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { homeCaseStudiesContent } from "@/data/home";
import { cn } from "@/lib/utils";

/**
 * Case studies preview section on the homepage.
 *
 * Sizing strictly matches the prototype (Cases.dc.html):
 * - Desktop container locked at 500px (31.25rem) height
 * - 2-column layout: 735px (45.9375rem) left card, 1fr right column
 * - Right column: 2 rows of 236px (14.75rem) each with 28px (1.75rem) gap
 *
 * All text and metrics originate from src/data/home.ts.
 */
export function HomeCaseStudies() {
  const { eyebrow, title, description, cta, showStories, featured, items } =
    homeCaseStudiesContent;

  return (
    <section
      id="cases"
      className="relative overflow-hidden contain-paint bg-white pt-20 pb-24 sm:pt-24 sm:pb-28 lg:pt-[6.25rem] lg:pb-[6.875rem]"
    >
      {/* Top dividing hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-line"
      />

      {/* Subtle dotted background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(78,159,216,0.34)_1px,transparent_1.2px)] [background-size:1.625rem_1.625rem] [mask-image:radial-gradient(70%_60%_at_50%_55%,#000,transparent)]"
      />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-60 hidden h-[32.5rem] w-[40rem] rounded-full bg-brand/10 blur-[7rem] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        {/* Section header */}
        <Reveal>
          <div
            className={cn(
              "flex flex-col justify-between gap-6 sm:flex-row",
              showStories ? "sm:items-end" : "sm:items-center",
            )}
          >
            <div>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl lg:mt-5 lg:text-[2.75rem] lg:leading-[1.12]">
                {title.firstLine} <br className="hidden sm:inline" />
                {title.secondLine}{" "}
                <span className="text-brand">{title.highlight}</span>
                {title.end}
              </h2>
            </div>
            <div className="max-w-[25rem]">
              <p className="font-sans text-base text-body sm:text-lg sm:leading-relaxed">
                {description}
              </p>
              {/* While the cards are hidden this button is the section's only action */}
              {!showStories && (
                <ButtonLink
                  href={cta.href}
                  withArrow
                  className="mt-6 max-sm:w-full"
                >
                  {cta.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </Reveal>

        {/* 2-Column showcase layout (locked to 500px height on desktop) */}
        {showStories && (
          <Reveal delay={100}>
            <div className="mt-10 grid grid-cols-1 gap-7 lg:mt-13 lg:h-[31.25rem] lg:grid-cols-[45.9375rem_1fr] lg:gap-7">
              {/* Featured Case Study (Dark Card: 735px x 500px on desktop) */}
              <Link
                href={featured.href}
                className="group relative block h-full overflow-hidden rounded-[1.625rem] border border-white/15 p-7 text-white shadow-[0_2.5rem_5rem_-2.125rem_rgba(10,10,14,0.7)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_3.125rem_5.625rem_-2.125rem_rgba(10,10,14,0.85)] max-lg:pb-24 sm:p-10 sm:max-lg:pb-26 lg:p-[2.5rem_2.75rem]"
                style={{
                  background:
                    "radial-gradient(70% 80% at 100% 0%, rgba(139,0,13,0.55), rgba(139,0,13,0) 70%), radial-gradient(60% 70% at 0% 100%, rgba(139,0,13,0.2), rgba(139,0,13,0) 70%), linear-gradient(160deg, #0C0C12, #050507)",
                }}
              >
                {/* Background image & gradient overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
                >
                  <div className="absolute top-0 right-0 h-full w-full opacity-60 transition-transform duration-1000 group-hover:scale-105 sm:w-[64%]">
                    <Image
                      src={featured.image}
                      alt=""
                      fill
                      className="object-cover object-[50%_62%] saturate-90"
                    />
                  </div>
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, #08080C 0%, #08080C 36%, rgba(8,8,12,0.72) 50%, rgba(8,8,12,0.18) 76%, rgba(8,8,12,0.06) 100%), linear-gradient(0deg, rgba(8,8,12,0.7) 0%, rgba(8,8,12,0) 32%), radial-gradient(60% 70% at 100% 0%, rgba(139,0,13,0.5), rgba(139,0,13,0) 70%)",
                    }}
                  />
                </div>

                {/* Decorative top hairline inside card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-11 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
                />

                {/* Animated Constellation Graph (Desktop only) */}
                <svg
                  aria-hidden="true"
                  width="380"
                  height="500"
                  viewBox="0 0 380 500"
                  className="pointer-events-none absolute top-0 right-0 hidden h-full w-auto opacity-75 lg:block"
                >
                  <path
                    d="M118 176 L220 258"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                    fill="none"
                  />
                  <path
                    d="M206 122 L220 258"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                    fill="none"
                  />
                  <path
                    d="M312 170 L220 258"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                    fill="none"
                  />
                  <path
                    d="M330 300 L220 258"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                    fill="none"
                  />
                  <path
                    d="M250 382 L220 258"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                    fill="none"
                  />
                  <path
                    d="M112 318 L220 258"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                    fill="none"
                  />
                  <circle cx="118" cy="176" r="4.5" fill="#fff" />
                  <circle cx="206" cy="122" r="4.5" fill="#fff" />
                  <circle cx="312" cy="170" r="4.5" fill="#fff" />
                  <circle cx="330" cy="300" r="4.5" fill="#fff" />
                  <circle cx="250" cy="382" r="4.5" fill="#fff" />
                  <circle cx="112" cy="318" r="4.5" fill="#fff" />
                  <circle
                    cx="220"
                    cy="258"
                    r="14"
                    fill="none"
                    stroke="#DD2B4C"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="220"
                    cy="258"
                    r="11"
                    fill="#8B000D"
                    stroke="rgba(255,255,255,0.85)"
                    strokeWidth="2"
                  />
                  <circle cx="220" cy="258" r="4" fill="#fff" />
                </svg>

                {/* Floating badges on desktop */}
                {featured.pills && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[3.625rem] right-10 hidden items-center gap-2 rounded-full border border-white/28 bg-white/12 px-4 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur-md lg:flex"
                    >
                      <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-success text-xs text-white">
                        ✓
                      </span>
                      <span>{featured.pills[0]}</span>
                    </div>
                    {featured.pills[1] && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-28 bottom-[3.125rem] hidden rounded-full border border-white/28 bg-white/12 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md lg:block"
                      >
                        {featured.pills[1]}
                      </div>
                    )}
                  </>
                )}

                {/* Card primary text */}
                <div className="relative z-10">
                  <span className="inline-block rounded-full border border-white/25 px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.08em] text-white/80 uppercase">
                    {featured.tag}
                  </span>

                  <h3 className="mt-5.5 max-w-[23.75rem] font-display text-2xl font-semibold leading-[1.25] text-white sm:text-[1.875rem]">
                    {featured.title}
                  </h3>

                  {/* Big stat callouts */}
                  {featured.stats && (
                    <div className="mt-6.5 flex items-baseline gap-11">
                      {featured.stats.map((stat) => (
                        <div key={stat.label}>
                          <p className="font-mono text-4xl font-medium tracking-[-0.03em] text-white sm:text-[4rem] sm:leading-none">
                            {stat.value}
                          </p>
                          <p className="mt-2.5 text-[0.9375rem] text-white/70">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="mt-6.5 max-w-[21.25rem] text-sm leading-[1.55] text-white/80 sm:text-base">
                    {featured.description}
                  </p>

                  <p className="mt-5.5 max-w-[21.875rem] border-l-[2.5px] border-brand-bright pl-4 text-sm leading-[1.5] italic text-white sm:text-base">
                    {featured.quote}
                  </p>
                </div>

                {/* Arrow button bottom right */}
                <span
                  aria-hidden="true"
                  className="absolute right-7 bottom-7 flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-white/12 text-xl text-white shadow-md transition-transform duration-300 group-hover:translate-x-1.5 sm:right-11 sm:bottom-9.5"
                >
                  →
                </span>
              </Link>

              {/* Right Stack: Exactly 2 Case Study Cards (each ~236px tall on desktop) */}
              <div className="flex flex-col gap-7 lg:grid lg:h-[31.25rem] lg:grid-rows-2 lg:gap-7">
                {items.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.625rem] border border-[#E2E2E6] bg-gradient-to-br from-white to-[#F8F8F9] p-6 max-lg:pb-18 lg:block shadow-[0_1.375rem_2.75rem_-1.75rem_rgba(20,30,70,0.28)] transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/35 hover:shadow-[0_2.125rem_3.75rem_-1.75rem_rgba(20,30,70,0.4)] sm:p-7 lg:p-[1.625rem_1.75rem]"
                  >
                    {/* Category tag */}
                    <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
                      {item.tag}
                    </p>

                    {/* Title */}
                    <h3 className="mt-2.5 max-w-[17rem] font-display text-lg font-semibold tracking-[-0.01em] text-ink sm:text-xl">
                      {item.title}
                    </h3>

                    {/* Micro thumbnail top right */}
                    <div
                      aria-hidden="true"
                      className={
                        // Phones and tablets: a full width image banner at the top of the card
                        "relative order-first mb-5 h-40 w-full overflow-hidden rounded-2xl border border-white/40 shadow-[0_0.75rem_1.625rem_-0.875rem_rgba(10,10,14,0.6)] sm:h-48 " +
                        "lg:absolute lg:top-6 lg:right-6 lg:mb-0 lg:h-[5.375rem] lg:w-[8.125rem]"
                      }
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                      {item.badge && (
                        <div className="absolute bottom-1.5 left-2.5 flex items-center gap-1.5 text-xs font-semibold text-white">
                          <span
                            className={`h-1.5 w-1.5 rounded-full bg-brand-bright ${
                              item.liveBadge ? "animate-pulse-live" : ""
                            }`}
                          />
                          <span className="text-[0.75rem]">{item.badge}</span>
                        </div>
                      )}
                    </div>

                    <p className="mt-3 max-w-[20rem] text-sm leading-[1.55] text-body sm:text-[0.9375rem]">
                      {item.description}
                    </p>

                    <p className="mt-3.5 max-w-[25rem] border-l-[2.5px] border-brand pl-3.5 text-sm leading-[1.45] italic text-ink sm:text-[0.9375rem]">
                      {item.quote}
                    </p>

                    {/* Red circular arrow trigger bottom right (fades & slides on hover) */}
                    <span
                      aria-hidden="true"
                      className="absolute right-6 bottom-5.5 flex h-9.5 w-9.5 items-center justify-center rounded-full bg-brand text-white shadow-md transition-all duration-300 lg:-translate-x-2 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
                    >
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
