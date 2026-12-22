import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import type { UseCaseItem } from "@/types";

interface UseCaseCardProps {
  useCase: UseCaseItem;
  index: number;
}

/**
 * An individual use case deep-dive section on /product-and-solutions.
 *
 * Sourced directly from Solutions.dc.html:
 * - Alternates orientation: even indices image left, odd indices image right.
 * - Photo container with saturate/contrast grading, watermark number, and floating verified chip.
 * - Structured copy: category tag, headline, "The messy part" callout with red inset bar,
 *   3 numbered flow steps with blue circular badges, and outcome bar linking to case study.
 */
export function UseCaseCard({ useCase, index }: UseCaseCardProps) {
  const isImageRight = index % 2 !== 0;

  // Split tag into number prefix (e.g. "01 / 06") and category title
  const tagParts = useCase.tag.split(" ");
  const numberPrefix = tagParts.slice(0, 3).join(" "); // "01 / 06"
  const tagTitle = tagParts.slice(3).join(" "); // e.g. "Consolidation & close"

  return (
    <section
      id={useCase.id}
      className="scroll-mt-36 bg-white pt-14 sm:pt-24 lg:pt-[6rem]"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div
            className={`grid grid-cols-1 items-center gap-7 sm:gap-12 lg:gap-20 ${
              isImageRight
                ? "lg:grid-cols-[minmax(0,1fr)_35rem]"
                : "lg:grid-cols-[35rem_minmax(0,1fr)]"
            }`}
          >
            {/* Visual Photo Card */}
            <div
              className={`group relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] shadow-[0_50px_90px_-50px_rgba(10,10,14,0.7)] transition-all duration-700 sm:aspect-auto sm:h-[30rem] sm:rounded-[1.625rem] lg:h-[32.5rem] ${
                isImageRight ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <Image
                src={useCase.image}
                alt={useCase.heading}
                fill
                sizes="(min-width: 1024px) 35rem, 100vw"
                className="object-cover saturate-90 contrast-[1.03] transition-transform duration-1000 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45"
              />

              {/* Large number watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 right-4.5 font-display text-6xl sm:top-4.5 sm:right-6 sm:text-7xl font-semibold leading-none text-white/90 drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:text-[5.5rem]"
              >
                {useCase.number}
              </span>

              {/* Floating verified status chip */}
              <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl sm:bottom-6 sm:left-6 bg-white/95 p-3 pr-4.5 shadow-[0_24px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
                <span className="flex h-7.5 w-7.5 flex-none items-center justify-center rounded-full bg-success text-white">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.06em] text-sky-deep uppercase">
                    {useCase.chip.primary}
                  </p>
                  <p className="font-sans text-sm font-semibold text-ink sm:text-[0.9375rem]">
                    {useCase.chip.secondary}
                  </p>
                </div>
              </div>
            </div>

            {/* Structured Text Content */}
            <div className={isImageRight ? "lg:order-1" : "lg:order-2"}>
              {/* Category tag */}
              <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.08em] uppercase">
                <span className="font-semibold text-ink">{numberPrefix}</span>
                <span className="text-sky-deep">{tagTitle}</span>
              </p>

              {/* Heading */}
              <h2 className="mt-3.5 font-display text-[1.75rem] font-semibold tracking-[-0.02em] leading-[1.15] sm:mt-4 sm:text-3xl sm:leading-tight text-ink sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
                {useCase.heading}
              </h2>

              {/* "The messy part" callout */}
              <div className="mt-5.5 rounded-2xl border-l-[3.5px] border-brand bg-[#FBF5F5] p-4.5 sm:p-5">
                <span className="font-mono text-xs font-medium tracking-[0.08em] text-brand uppercase">
                  {useCase.messyPart.label}
                </span>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#3F3F46] sm:text-base">
                  {useCase.messyPart.text}
                </p>
              </div>

              {/* 3-Step process */}
              <p className="mt-5.5 font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                {useCase.handlesTitle}
              </p>
              <ul className="mt-3 space-y-2.5">
                {useCase.steps.map((step, idx) => (
                  <li
                    key={step}
                    className="group grid grid-cols-[1.75rem_minmax(0,1fr)] items-start gap-3 text-sm leading-relaxed text-ink sm:text-[0.96875rem]"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-soft font-mono text-xs font-medium text-sky-deep transition-all duration-300 group-hover:border-sky group-hover:bg-sky group-hover:text-white">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ul>

              {/* Outcome Bar */}
              <div className="mt-6 flex flex-col justify-between gap-3 border-t border-sky-soft/60 pt-5 sm:flex-row sm:items-center sm:gap-6">
                <div className="flex items-center gap-3 font-display text-base font-semibold text-ink sm:text-lg">
                  <span className="flex h-6.5 w-6.5 flex-none items-center justify-center rounded-full bg-success text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                  <span>{useCase.outcome.highlight}</span>
                </div>

                <Link
                  href={useCase.outcome.linkHref}
                  className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-sky-deep transition-colors hover:text-brand"
                >
                  <span>{useCase.outcome.linkText}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
