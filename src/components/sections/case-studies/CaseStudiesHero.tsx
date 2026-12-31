"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check } from "lucide-react";

import { CountUp } from "@/components/ui/CountUp";
import { PageHero, PageHeroText } from "@/components/shared/PageHero";
import { cn } from "@/lib/utils";
import type { CaseStudiesPageContent } from "@/types";

interface CaseStudiesHeroProps {
  hero: CaseStudiesPageContent["hero"];
}

/**
 * Case Studies page hero section.
 * Sits at the top of /case-studies.
 * Uses the shared page top, with a proof metrics counter and a 12-second picture of many ledgers
 * becoming one report. It plays once, waits while it is off screen, and stays on the finished report.
 */
export function CaseStudiesHero({ hero }: CaseStudiesHeroProps) {
  const { eyebrow, title, description, storyCta, metrics, stage } = hero;

  // The animated picture. Its CSS animations are paused while it is off screen
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // It plays only once, so it waits until a good part of it can be seen
        el.classList.toggle("animations-paused", entry.intersectionRatio < 0.35);
      },
      { threshold: [0, 0.35] },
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
        // The picture is one image to screen readers. It is drawn at full size, never scaled down,
        // so its text stays at 12px or more. It grows taller when the checks need a second row.
        <div
          ref={stageRef}
          role="img"
          aria-label={stage.label}
          className="relative flex min-h-108 flex-col items-center gap-3 overflow-hidden rounded-3xl bg-ink p-4 select-none contain-paint [--spread:0.6] sm:[--spread:0.8]"
        >
          {/* Soft red glow behind the picture */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-84 w-104 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.35),transparent)]" />

          {/* Command bar */}
          <div className="animate-cmd-a relative z-20 flex h-12 w-full max-w-90 flex-none items-center gap-2.5 rounded-2xl bg-white px-3 lg:max-w-[85%]">
            <span className="hidden size-6 flex-none items-center justify-center rounded-lg bg-brand/10 font-mono text-xs font-semibold text-brand sm:flex">
              ⌘
            </span>
            <span className="animate-type-text block max-w-[34ch] overflow-hidden whitespace-nowrap border-r-2 border-brand font-mono text-xs font-medium text-ink max-sm:tracking-tight">
              {stage.command}
            </span>
            <span className="ml-auto flex size-8 flex-none items-center justify-center rounded-xl bg-brand text-white max-[389px]:hidden">
              <ArrowRight className="size-4" />
            </span>
          </div>

          {/* System badges fly in, then merge into the report. Phones show every other one, closer together. */}
          <div className="absolute left-1/2 top-[56%] grid size-0 place-content-center place-items-center sm:top-[54%]">
            {stage.systems.map((sys, index) => (
              <span
                key={`${sys.name}-${sys.country}`}
                className={cn(
                  "animate-tl-a motion-reduce:hidden [grid-area:1/1] min-w-20 flex-col items-center rounded-xl border border-white/15 bg-ink-soft px-2 py-1 text-xs leading-snug whitespace-nowrap text-white will-change-transform",
                  index % 2 === 0 ? "flex" : "hidden sm:flex",
                )}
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
                <b className="font-semibold">{sys.name}</b>
                <i className="font-mono not-italic tracking-[0.08em] text-white/70">{sys.country}</i>
              </span>
            ))}
          </div>

          {/* Finished report */}
          <div className="animate-pl-a relative z-10 w-full max-w-80 rounded-[1.25rem] bg-white p-4 text-ink will-change-transform sm:max-w-90 lg:max-w-[75%]">
            <div className="flex items-center justify-between gap-2 border-b border-sky-soft/60 pb-2.5 font-mono text-xs whitespace-nowrap uppercase text-muted">
              <span>{stage.plCard.title}</span>
              <i className="rounded-full bg-mist px-1.5 py-0.5 font-medium not-italic text-sky-deep">
                {stage.plCard.entitiesLabel}
              </i>
            </div>

            <div className="mt-2 space-y-2">
              {stage.plCard.rows.map((row) => (
                <div key={row.label} className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 pt-1 text-label leading-normal">
                  <span className="text-body">{row.label}</span>
                  <b className="font-mono font-medium text-ink">{row.value}</b>
                  <div className="col-span-2 h-1.25 overflow-hidden rounded-full bg-mist">
                    <div
                      className="animate-bar-a h-full origin-left rounded-full bg-linear-to-r from-sky-soft to-sky"
                      style={{ width: `${row.percent}%`, animationDelay: row.delay || "0s" }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-sky-soft/60 pt-2.5 text-label text-muted">
              <span>{stage.plCard.footer.label}</span>
              <b className="font-display text-lg font-semibold leading-none text-ink">{stage.plCard.footer.value}</b>
            </div>
          </div>

          {/* Completed checks, under the report so they never cover its figures */}
          <div className="relative z-10 flex flex-wrap justify-center gap-2">
            {stage.chips.map((chip, index) => (
              <span
                key={chip}
                className="animate-ck-a inline-flex h-8 items-center gap-2 rounded-full border border-white/15 bg-ink-soft pl-1.5 pr-3 text-xs font-medium whitespace-nowrap text-white"
                style={{ animationDelay: `${index * 0.6}s` }}
              >
                <i className="flex size-5 items-center justify-center rounded-full bg-success text-white">
                  <Check className="size-3 stroke-[3]" />
                </i>
                {chip}
              </span>
            ))}
          </div>
        </div>
      }
    >
      <PageHeroText>{description}</PageHeroText>
              {/* Action Buttons */}
              <div className="mt-7 lg:mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:gap-3.5">
                <Link
                  href={storyCta.href}
                  className="inline-flex h-[3.25rem] items-center justify-center gap-2.5 rounded-[0.875rem] lg:rounded-full bg-brand px-6 lg:px-[1.625rem] font-sans text-base lg:text-note font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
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
