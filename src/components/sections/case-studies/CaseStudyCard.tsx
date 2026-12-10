import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudyItem } from "@/types";

interface CaseStudyCardProps {
  study: CaseStudyItem;
  index: number;
}

/**
 * An individual case study deep-dive section on /case-studies.
 *
 * Sourced directly from CaseStudies.dc.html:
 * - Alternates photo left / right.
 * - Big watermark stat & category badge on photo.
 * - Challenge vs What changed 2-column comparison.
 * - Minimalist blockquote with brand red left border.
 * - 3-metric statistics cards with hover lifts.
 * - Distinctive pill CTA button with rotating arrow circle.
 */
export function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  const isImageRight = index % 2 !== 0;

  return (
    <section
      id={study.id}
      className="scroll-mt-28 bg-white pb-16 lg:pb-32 [content-visibility:auto] [contain-intrinsic-size:auto_35rem]"
    >
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <Reveal>
          <article
            className={`grid grid-cols-1 items-center gap-7 lg:gap-20 ${
              isImageRight
                ? "lg:grid-cols-[minmax(0,1fr)_35rem]"
                : "lg:grid-cols-[35rem_minmax(0,1fr)]"
            }`}
          >
            {/* Visual Photo Card */}
            <div
              className={`group relative aspect-[4/3.4] sm:aspect-[16/11] lg:aspect-auto w-full overflow-hidden rounded-[1.375rem] lg:rounded-[1.75rem] shadow-[0_1.875rem_3.75rem_-2.25rem_rgba(10,10,14,0.7)] lg:shadow-[0_3.125rem_5.625rem_-3.125rem_rgba(10,10,14,0.7)] transition-all duration-700 lg:h-[34rem] ${
                isImageRight ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <Image
                src={study.image}
                alt={study.heading}
                fill
                sizes="(min-width: 1024px) 35rem, 100vw"
                loading="lazy"
                className="object-cover saturate-90 contrast-[1.03] transition-transform duration-1000 group-hover:scale-105"
              />
              {/* Vignette gradients */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,5,8,0.72)_0%,rgba(5,5,8,0)_50%),linear-gradient(160deg,rgba(139,0,13,0)_50%,rgba(139,0,13,0.28)_100%)]"
              />

              {/* Top Category Tag Pill */}
              <span className="absolute top-4 left-[1.125rem] lg:top-[1.625rem] lg:left-7 inline-flex h-[1.875rem] lg:h-8 items-center rounded-full bg-[#0A0A0B]/42 px-3 lg:px-3.5 font-mono text-xs font-medium tracking-[0.06em] lg:tracking-[0.08em] text-white uppercase shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22)] backdrop-blur-md">
                {study.industry}
              </span>

              {/* Bottom Big Statistic Overlay */}
              <div className="absolute bottom-[1.125rem] left-5 lg:bottom-[1.625rem] lg:left-8 text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
                <p className="font-display text-[3.25rem] font-semibold leading-none tracking-[-0.025em] lg:text-[4.5rem]">
                  {study.badge.value}
                </p>
                <p className="mt-2 lg:mt-2.5 font-mono text-xs font-medium tracking-[0.08em] text-white/80 uppercase">
                  {study.badge.label}
                </p>
              </div>
            </div>

            {/* Structured Text Content */}
            <div className={isImageRight ? "lg:order-1" : "lg:order-2"}>
              {/* Category tag with cyan dash */}
              <p className="flex items-center gap-3 lg:gap-3.5 font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-6 lg:w-7 bg-sky"
                />
                <span>
                  Story {study.number} · {study.company}
                </span>
              </p>

              {/* Heading */}
              <h2 className="mt-4 lg:mt-[1.125rem] font-display text-[1.875rem] font-semibold tracking-[-0.02em] leading-[1.16] text-ink sm:text-[2.375rem] lg:text-[2.5rem] lg:leading-[1.12]">
                {study.heading}
              </h2>

              {/* Lead summary (mobile & tablet only per CaseStudiesR.dc.html) */}
              <p className="mt-4 font-sans text-[1.0625rem] leading-[1.6] text-body lg:hidden">
                {study.lead}
              </p>

              {/* Challenge vs What Changed 2-Column Comparison */}
              <div className="mt-[1.625rem] grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                    The challenge
                  </p>
                  <p className="mt-2 lg:mt-2.5 text-[0.9375rem] leading-[1.65] text-[#4A4A52]">
                    {study.challenge}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                    What changed
                  </p>
                  <p className="mt-2 lg:mt-2.5 text-[0.9375rem] leading-[1.65] text-[#4A4A52]">
                    {study.whatPlainflowDid}
                  </p>
                </div>
              </div>

              {/* Blockquote with brand red left border */}
              <blockquote className="mt-[1.875rem] lg:mt-[1.625rem] border-l-2 border-brand pl-5 lg:pl-6">
                <p className="font-display text-[1.3125rem] font-medium leading-[1.4] tracking-[-0.01em] text-ink">
                  “{study.quote.text}”
                </p>
                <cite className="mt-3 lg:mt-3.5 block font-sans text-sm not-italic text-[#6B6B74]">
                  {study.quote.role}
                </cite>
              </blockquote>

              {/* 3 Metric Cards (.s-mt / .mt) */}
              <div className="mt-7 lg:mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-baseline justify-between gap-3 rounded-2xl bg-[#F7F7F8] px-[1.125rem] py-4 shadow-[inset_0_0_0_1px_#EDEDEF] transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:flex-col sm:items-start sm:gap-2 sm:rounded-[1.125rem] sm:p-[0.875rem_1.125rem]"
                  >
                    <p className="font-mono text-xs tracking-[0.08em] text-[#6B6B74] uppercase">
                      {metric.label}
                    </p>
                    <p className="font-mono text-base font-medium text-ink sm:text-[1.0625rem]">
                      {metric.value.includes("→") ? (
                        <>
                          Weeks <span className="text-brand">→</span> days
                        </>
                      ) : (
                        metric.value
                      )}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pill Button (.rd-more) with rotating arrow */}
              <div className="mt-6 lg:mt-[1.375rem]">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group flex sm:inline-flex w-full sm:w-auto h-14 sm:h-[3.25rem] items-center justify-between sm:gap-4 rounded-full bg-ink pr-2 pl-6 sm:pl-[1.625rem] font-sans text-[0.9375rem] font-semibold text-white shadow-[0_18px_36px_-18px_rgba(10,10,11,0.7)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand hover:shadow-[0_24px_44px_-18px_rgba(139,0,13,0.7)]"
                >
                  <span>Read the full story</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-brand">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
