"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";

import { CountUp } from "@/components/ui/CountUp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import type { CaseStudiesPageContent } from "@/types";

interface CaseStudiesHeroProps {
  hero: CaseStudiesPageContent["hero"];
}

/**
 * Case Studies page hero section.
 * Sits at the top of /case-studies.
 * Features a high-contrast dark atmosphere with glowing radial ambience,
 * proof metrics counter, and the signature 12-second choreographed
 * multi-entity consolidation animation matching CaseStudies.dc.html.
 *
 * Performance: the animation stage CSS keyframes are paused via
 * `animation-play-state: paused` while the section is off-screen,
 * eliminating compositing work for visitors who navigate away or
 * arrive via a deep link.
 */
export function CaseStudiesHero({ hero }: CaseStudiesHeroProps) {
  const { eyebrow, title, description, metrics, stage } = hero;

  // The animation stage element — CSS animations are paused while invisible
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // "paused" class sets animation-play-state: paused on all descendants
        el.classList.toggle("animations-paused", !entry.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden contain-paint bg-ink pt-12 pb-12 text-white sm:pt-12 sm:pb-12 lg:pt-[3.75rem] lg:pb-16">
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

      <div className="relative z-10 mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_40rem] lg:gap-16">
          {/* Left Column: Heading, description, action buttons, and metrics */}
          <Reveal immediate>
            <div>
              <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-soft">
                {eyebrow}
              </Eyebrow>

              <h1 className="mt-3.5 lg:mt-6 font-display text-[2.625rem] font-semibold leading-[1.12] tracking-[-0.02em] text-white sm:text-[3.75rem] lg:text-[4.25rem] lg:leading-[1.04] lg:tracking-[-0.03em]">
                <span>{title.lead} </span>
                <br className="hidden lg:inline" />
                <span className="text-brand-bright">{title.highlight}</span>
              </h1>

              <p className="mt-[1.125rem] lg:mt-[1.625rem] max-w-[35rem] lg:max-w-[32.5rem] font-sans text-[1.0625rem] leading-[1.6] text-white/72 lg:text-lg">
                {description}
              </p>

              {/* Action Buttons */}
              <div className="mt-7 lg:mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:gap-3.5">
                <Link
                  href="#voices"
                  className="inline-flex h-[3.25rem] items-center justify-center gap-2.5 rounded-[0.875rem] lg:rounded-full bg-brand px-6 lg:px-[1.625rem] font-sans text-base lg:text-[0.9375rem] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(179,18,30,0.75)] lg:shadow-[0_18px_36px_-14px_rgba(179,18,30,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
                >
                  <span>Watch customer videos</span>
                  <span aria-hidden="true" className="text-xs">▶</span>
                </Link>
                <Link
                  href={siteConfig.bookDemoHref}
                  className="inline-flex h-[3.25rem] items-center justify-center rounded-[0.875rem] lg:rounded-full border-0 bg-transparent px-6 lg:px-[1.625rem] font-sans text-base lg:text-[0.9375rem] font-semibold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.35)] transition-all hover:bg-white/[0.08] hover:-translate-y-0.5"
                >
                  Book a demo
                </Link>
              </div>

              {/* 3 Metrics Row */}
              <div className="mt-9 lg:mt-10 grid grid-cols-[0.6fr_0.7fr_1.5fr] gap-3 border-t border-sky-soft/28 pt-[1.375rem] lg:pt-6 sm:grid-cols-[auto_auto_auto] sm:justify-start sm:gap-x-9 lg:gap-x-8">
                {metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={idx > 0 ? "lg:border-l lg:border-sky-soft/28 lg:pl-8" : ""}
                  >
                    <p className="whitespace-nowrap font-display text-2xl font-semibold leading-none tracking-[-0.02em] text-white sm:text-[2.125rem]">
                      {metric.value.includes("→") ? (
                        <>
                          Weeks <span className="text-brand-bright">→</span> days
                        </>
                      ) : /^\d+$/.test(metric.value) ? (
                        <CountUp value={Number(metric.value)} />
                      ) : (
                        metric.value
                      )}
                    </p>
                    <p className="mt-2 lg:mt-2.5 font-mono text-xs font-medium tracking-[0.06em] lg:tracking-[0.08em] text-white/60 uppercase">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: 12-second choreographed consolidation animation stage */}
          <Reveal immediate delay={100}>
            <div className="relative mx-auto flex h-[25.1875rem] sm:h-[35rem] lg:h-[32.5rem] w-full max-w-[40rem] items-center justify-center">
              {/* Responsive container scaling for mobile/tablet screens */}
              {/*
                animations-paused: utility class added/removed by the IntersectionObserver above.
                When present, every CSS animation inside is paused via globals.css rule.
              */}
              <div
                ref={stageRef}
                className="relative h-[32.5rem] w-[40rem] scale-[0.68] xs:scale-[0.729] sm:scale-100 origin-center select-none"
              >
                {/* Radial ambient glow behind stage */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[44%] -ml-[16.25rem] -mt-[13.125rem] h-[26.25rem] w-[32.5rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.35),transparent)]"
                />

                {/* Top Command Bar */}
                <div className="animate-cmd-a absolute left-1/2 top-[1.125rem] -ml-[14.0625rem] z-20 flex h-[3.5rem] w-[28.125rem] items-center gap-3 rounded-2xl bg-white/95 px-4 shadow-[0_1.5rem_3.125rem_-1.25rem_rgba(0,0,0,0.8)]">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F5E6E7] font-mono text-sm font-semibold text-brand">
                    ⌘
                  </span>
                  <span className="animate-type-text block shrink-0 overflow-hidden whitespace-nowrap border-r-2 border-brand font-mono text-sm font-medium text-ink max-w-[34ch]">
                    {stage.command}
                  </span>
                  <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Flying System Badges (Converge into center P&L) */}
                <div className="absolute left-1/2 top-1/2 h-0 w-0">
                  {stage.systems.map((sys) => (
                    <span
                      key={`${sys.name}-${sys.country}`}
                      className="animate-tl-a absolute -left-[3.25rem] -top-[1.625rem] flex h-[3.25rem] w-[6.5rem] flex-col items-center justify-center gap-0.5 rounded-[0.875rem] border border-white/15 bg-white/[0.07] text-white shadow-[0_1rem_1.875rem_-1.125rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-md will-change-transform"
                      style={
                        {
                          "--x0": sys.x0 || "0px",
                          "--y0": sys.y0 || "0px",
                          "--x1": sys.x1 || "0px",
                          "--y1": sys.y1 || "0px",
                          animationDelay: sys.delay || "0s",
                        } as React.CSSProperties
                      }
                    >
                      <b className="font-sans text-[0.8125rem] font-semibold leading-tight text-white">
                        {sys.name}
                      </b>
                      <i className="font-mono text-xs not-italic tracking-[0.08em] text-white/60">
                        {sys.country}
                      </i>
                    </span>
                  ))}
                </div>

                {/* Central Consolidated P&L Card */}
                <div className="animate-pl-a absolute left-1/2 top-[6.5rem] -ml-[12.1875rem] z-10 w-[24.375rem] rounded-[1.25rem] bg-white p-5 sm:p-5.5 text-ink shadow-[0_2.5rem_5rem_-1.875rem_rgba(0,0,0,0.9)] will-change-transform">
                  <div className="flex items-center justify-between border-b border-sky-soft/60 pb-3 font-mono text-xs uppercase tracking-[0.06em] text-muted">
                    <span>{stage.plCard.title}</span>
                    <i className="rounded-full bg-[#F5E6E7] px-2 py-1 font-mono text-[0.6875rem] font-medium not-italic text-brand">
                      {stage.plCard.entitiesLabel}
                    </i>
                  </div>

                  <div className="mt-2.5 space-y-2.5 text-sm">
                    {stage.plCard.rows.map((row) => (
                      <div key={row.label} className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1.5 pt-1">
                        <span className="text-body text-[0.8125rem] sm:text-sm">{row.label}</span>
                        <b className="font-mono text-[0.8125rem] sm:text-sm font-medium text-ink">
                          {row.value}
                        </b>
                        <div className="col-span-2 h-[0.3125rem] overflow-hidden rounded-full bg-[#F1F1F3]">
                          <div
                            className="animate-bar-a h-full rounded-full bg-gradient-to-r from-sky-soft to-sky origin-left"
                            style={{
                              width: `${row.percent}%`,
                              animationDelay: row.delay || "0s",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-sky-soft/60 pt-3 text-sm text-muted">
                    <span className="text-xs sm:text-sm">{stage.plCard.footer.label}</span>
                    <b className="font-display text-lg sm:text-xl font-semibold text-brand">
                      {stage.plCard.footer.value}
                    </b>
                  </div>
                </div>

                {/* Floating Checked Chips */}
                {/* Chip 1: Intercompany eliminated */}
                <span
                  className="animate-ck-a absolute -left-[0.875rem] top-[19.875rem] z-20 inline-flex h-10 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0E0E12]/85 px-4 pl-2 text-sm font-medium text-white shadow-[0_1.25rem_2.5rem_-1.25rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-md"
                  style={{ animationDelay: "0s" }}
                >
                  <i className="flex h-6 w-6 items-center justify-center rounded-full bg-success not-italic text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </i>
                  <span>{stage.chips[0]}</span>
                </span>

                {/* Chip 2: FX translated */}
                <span
                  className="animate-ck-a absolute -right-[0.625rem] top-[9.375rem] z-20 inline-flex h-10 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0E0E12]/85 px-4 pl-2 text-sm font-medium text-white shadow-[0_1.25rem_2.5rem_-1.25rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-md"
                  style={{ animationDelay: "0.6s" }}
                >
                  <i className="flex h-6 w-6 items-center justify-center rounded-full bg-success not-italic text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </i>
                  <span>{stage.chips[1]}</span>
                </span>

                {/* Chip 3: Board pack ready */}
                <span
                  className="animate-ck-a absolute left-[16.875rem] top-[24.5rem] z-20 inline-flex h-10 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0E0E12]/85 px-4 pl-2 text-sm font-medium text-white shadow-[0_1.25rem_2.5rem_-1.25rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-md"
                  style={{ animationDelay: "1.2s" }}
                >
                  <i className="flex h-6 w-6 items-center justify-center rounded-full bg-success not-italic text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </i>
                  <span>{stage.chips[2]}</span>
                </span>

                {/* Bottom Customer Videos Button Card */}
                <Link
                  href="#voices"
                  aria-label="Watch customer videos"
                  className="group absolute -right-2 -bottom-11 z-30 h-32 w-52 overflow-hidden rounded-2xl bg-[#111] shadow-[0_1.5rem_3.125rem_-1.25rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.12)] transition-transform duration-500 ease-out-expo hover:-translate-y-1 hover:scale-[1.02]"
                >
                  {(
                    stage.videoImages || [
                      "/images/case-studies/featured-video.jpg",
                      "/images/case-studies/video-medical.jpg",
                      "/images/case-studies/video-lending.jpg",
                      "/images/case-studies/video-payments.jpg",
                    ]
                  ).map((imgSrc, idx) => (
                    <span
                      key={imgSrc}
                      className="animate-ct-a absolute inset-0 bg-cover bg-[center_30%]"
                      style={{
                        backgroundImage: `url(${imgSrc})`,
                        animationDelay: `${idx * 3}s`,
                        opacity: idx === 0 ? 1 : 0,
                      }}
                    />
                  ))}
                  <span className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-[#050508]/75" />
                  <span className="absolute right-2.5 top-2.5 flex h-7.5 w-7.5 items-center justify-center rounded-full bg-brand/90 text-white shadow-md transition-transform group-hover:scale-110">
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </span>
                  <span className="absolute bottom-2.5 left-3 font-mono text-xs uppercase tracking-[0.08em] text-white">
                    {stage.videoCtaLabel}
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
