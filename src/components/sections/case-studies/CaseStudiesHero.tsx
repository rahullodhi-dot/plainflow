"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check } from "lucide-react";

import { CountUp } from "@/components/ui/CountUp";
import { PageHero, PageHeroText } from "@/components/shared/PageHero";
import type { CaseStudiesPageContent } from "@/types";

interface CaseStudiesHeroProps {
  hero: CaseStudiesPageContent["hero"];
}

/**
 * Case Studies page hero section.
 * Sits at the top of /case-studies.
 * Uses the shared page top, with a proof metrics counter and the signature 12-second choreographed
 * multi-entity consolidation animation matching CaseStudies.dc.html.
 *
 * Performance: the animation stage CSS keyframes are paused via
 * `animation-play-state: paused` while the section is off-screen,
 * eliminating compositing work for visitors who navigate away or
 * arrive via a deep link.
 */
export function CaseStudiesHero({ hero }: CaseStudiesHeroProps) {
  const { eyebrow, title, description, storyCta, metrics, stage } = hero;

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
    <PageHero
      eyebrow={eyebrow}
      title={
        <>
          {title.lead} <span className="block text-brand">{title.highlight}</span>
        </>
      }
      aside={
            <div className="relative flex h-76 items-center justify-center overflow-hidden rounded-3xl bg-ink contain-paint sm:h-108">
              {/* Responsive container scaling for mobile/tablet screens */}
              {/*
                animations-paused: utility class added/removed by the IntersectionObserver above.
                When present, every CSS animation inside is paused via globals.css rule.
              */}
              <div
                ref={stageRef}
                className="relative h-[32.5rem] w-[40rem] flex-none scale-[0.52] sm:scale-[0.8] origin-center select-none"
              >
                {/* Radial ambient glow behind stage */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[44%] -ml-[16.25rem] -mt-[13.125rem] h-[26.25rem] w-[32.5rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.35),transparent)]"
                />

                {/* Top Command Bar */}
                <div className="animate-cmd-a motion-reduce:animate-none absolute left-1/2 top-[1.125rem] -ml-[14.0625rem] z-20 flex h-[3.5rem] w-[28.125rem] items-center gap-3 rounded-2xl bg-white/95 px-4 shadow-[0_1.5rem_3.125rem_-1.25rem_rgba(0,0,0,0.8)]">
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
                      className="animate-tl-a motion-reduce:hidden absolute -left-[3.25rem] -top-[1.625rem] flex h-[3.25rem] w-[6.5rem] flex-col items-center justify-center gap-0.5 rounded-[0.875rem] border border-white/15 bg-white/[0.07] text-white shadow-[0_1rem_1.875rem_-1.125rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-md will-change-transform"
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
                <div className="animate-pl-a motion-reduce:animate-none absolute left-1/2 top-[6.5rem] -ml-[12.1875rem] z-10 w-[24.375rem] rounded-[1.25rem] bg-white p-5 sm:p-5.5 text-ink shadow-[0_2.5rem_5rem_-1.875rem_rgba(0,0,0,0.9)] will-change-transform">
                  <div className="flex items-center justify-between border-b border-sky-soft/60 pb-3 font-mono text-xs uppercase tracking-[0.06em] text-muted">
                    <span>{stage.plCard.title}</span>
                    <i className="rounded-full bg-mist px-2 py-1 font-mono text-[0.6875rem] font-medium not-italic text-sky-deep">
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
                    <b className="font-display text-lg sm:text-xl font-semibold text-ink">
                      {stage.plCard.footer.value}
                    </b>
                  </div>
                </div>

                {/* Floating Checked Chips */}
                {/* Chip 1: Intercompany eliminated */}
                <span
                  className="animate-ck-a motion-reduce:animate-none absolute -left-[0.875rem] top-[19.875rem] z-20 inline-flex h-10 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0E0E12]/85 px-4 pl-2 text-sm font-medium text-white shadow-[0_1.25rem_2.5rem_-1.25rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-md"
                  style={{ animationDelay: "0s" }}
                >
                  <i className="flex h-6 w-6 items-center justify-center rounded-full bg-success not-italic text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </i>
                  <span>{stage.chips[0]}</span>
                </span>

                {/* Chip 2: FX translated */}
                <span
                  className="animate-ck-a motion-reduce:animate-none absolute -right-[0.625rem] top-[9.375rem] z-20 inline-flex h-10 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0E0E12]/85 px-4 pl-2 text-sm font-medium text-white shadow-[0_1.25rem_2.5rem_-1.25rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-md"
                  style={{ animationDelay: "0.6s" }}
                >
                  <i className="flex h-6 w-6 items-center justify-center rounded-full bg-success not-italic text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </i>
                  <span>{stage.chips[1]}</span>
                </span>

                {/* Chip 3: Board packet ready */}
                <span
                  className="animate-ck-a motion-reduce:animate-none absolute left-[16.875rem] top-[24.5rem] z-20 inline-flex h-10 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0E0E12]/85 px-4 pl-2 text-sm font-medium text-white shadow-[0_1.25rem_2.5rem_-1.25rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-md"
                  style={{ animationDelay: "1.2s" }}
                >
                  <i className="flex h-6 w-6 items-center justify-center rounded-full bg-success not-italic text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </i>
                  <span>{stage.chips[2]}</span>
                </span>
              </div>
            </div>
      }
    >
      <PageHeroText>{description}</PageHeroText>
              {/* Action Buttons */}
              <div className="mt-7 lg:mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:gap-3.5">
                <Link
                  href={storyCta.href}
                  className="inline-flex h-[3.25rem] items-center justify-center gap-2.5 rounded-[0.875rem] lg:rounded-full bg-brand px-6 lg:px-[1.625rem] font-sans text-base lg:text-[0.9375rem] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(179,18,30,0.75)] lg:shadow-[0_18px_36px_-14px_rgba(179,18,30,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
                >
                  <span>{storyCta.label}</span>
                  <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* 3 Metrics Row */}
              {metrics.length > 0 && (
                <div className="mt-9 lg:mt-10 grid grid-cols-[0.6fr_0.7fr_1.5fr] gap-3 border-t border-mist-line pt-[1.375rem] lg:pt-6 sm:grid-cols-[auto_auto_auto] sm:justify-start sm:gap-x-9 lg:gap-x-8">
                {metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={idx > 0 ? "lg:border-l lg:border-mist-line lg:pl-8" : ""}
                  >
                    <p className="whitespace-nowrap font-display text-2xl font-semibold leading-none tracking-[-0.02em] text-ink sm:text-[2.125rem]">
                      {metric.value.includes("→") ? (
                        <>
                          Weeks <span className="text-brand">→</span> days
                        </>
                      ) : /^\d+$/.test(metric.value) ? (
                        <CountUp value={Number(metric.value)} />
                      ) : (
                        metric.value
                      )}
                    </p>
                    <p className="mt-2 lg:mt-2.5 font-mono text-xs font-medium tracking-[0.06em] lg:tracking-[0.08em] text-muted uppercase">
                      {metric.label}
                    </p>
                  </div>
                ))}
                </div>
              )}
    </PageHero>
  );
}
