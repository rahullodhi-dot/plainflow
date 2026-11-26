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
    <article
      id={study.id}
      className="scroll-mt-28 border-b border-sky-soft/40 py-20 last:border-b-0 sm:py-24 lg:py-28 [content-visibility:auto] [contain-intrinsic-size:auto_35rem]"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div
            className={`grid grid-cols-1 items-center gap-12 lg:gap-20 ${
              isImageRight
                ? "lg:grid-cols-[minmax(0,1fr)_35rem]"
                : "lg:grid-cols-[35rem_minmax(0,1fr)]"
            }`}
          >
            {/* Visual Photo Card */}
            <div
              className={`group relative h-[26rem] w-full overflow-hidden rounded-[1.625rem] shadow-[0_50px_90px_-50px_rgba(10,10,14,0.7)] transition-all duration-700 sm:h-[30rem] lg:h-[34rem] ${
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
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(160deg,transparent_50%,rgba(139,0,13,0.28)_100%)]"
              />

              {/* Top Category Tag Pill */}
              <span className="absolute top-6 left-6 inline-flex h-8 items-center rounded-full border border-white/20 bg-black/45 px-3.5 font-mono text-xs font-medium tracking-[0.08em] text-white uppercase backdrop-blur-md">
                {study.industry}
              </span>

              {/* Bottom Big Statistic Overlay */}
              <div className="absolute bottom-6 left-7 text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
                <p className="font-display text-5xl font-semibold leading-none tracking-[-0.025em] sm:text-6xl lg:text-[4.5rem]">
                  {study.badge.value}
                </p>
                <p className="mt-2.5 font-mono text-xs font-medium tracking-[0.08em] text-white/80 uppercase">
                  {study.badge.label}
                </p>
              </div>
            </div>

            {/* Structured Text Content */}
            <div className={isImageRight ? "lg:order-1" : "lg:order-2"}>
              {/* Category tag with cyan dash */}
              <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-7 bg-sky"
                />
                <span>
                  Story {study.number} · {study.company}
                </span>
              </p>

              {/* Heading */}
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] leading-tight text-ink sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
                {study.heading}
              </h2>

              {/* Challenge vs What Changed 2-Column Comparison */}
              <div className="mt-6.5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                    The challenge
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A52] sm:text-[0.9375rem]">
                    {study.challenge}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                    What changed
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A52] sm:text-[0.9375rem]">
                    {study.whatPlainflowDid}
                  </p>
                </div>
              </div>

              {/* Blockquote with brand red left border */}
              <blockquote className="mt-6.5 border-l-2 border-brand pl-6">
                <p className="font-display text-lg font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[1.3125rem]">
                  “{study.quote.text}”
                </p>
                <cite className="mt-3 block font-sans text-sm not-italic text-[#6B6B74]">
                  {study.quote.role}
                </cite>
              </blockquote>

              {/* 3 Metric Cards (.mt) */}
              <div className="mt-6.5 grid grid-cols-3 gap-3">
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[1.125rem] bg-[#F7F7F8] p-3.5 shadow-[inset_0_0_0_1px_#EDEDEF] transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:p-4"
                  >
                    <p className="font-mono text-xs tracking-[0.08em] text-[#6B6B74] uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-2 font-mono text-base font-medium text-ink sm:text-[1.0625rem]">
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
              <div className="mt-7">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group inline-flex items-center gap-4 rounded-full bg-ink py-1.5 pr-2 pl-6 font-sans text-sm font-semibold text-white shadow-[0_18px_36px_-18px_rgba(10,10,11,0.7)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand hover:shadow-[0_24px_44px_-18px_rgba(139,0,13,0.7)]"
                >
                  <span>Read the full story</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-brand">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
