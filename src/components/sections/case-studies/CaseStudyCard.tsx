import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudyItem } from "@/types";

interface CaseStudyCardProps {
  study: CaseStudyItem;
  index: number;
  storyLabel: string;
  readStoryLabel: string;
}

/** Alternating customer story feature used on the case studies overview page. */
export function CaseStudyCard({
  study,
  index,
  storyLabel,
  readStoryLabel,
}: CaseStudyCardProps) {
  const isImageRight = index % 2 !== 0;

  return (
    <section
      id={study.id}
      className="scroll-mt-28 bg-white pb-16 lg:pb-28 [content-visibility:auto] [contain-intrinsic-size:auto_35rem]"
    >
      <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <Reveal>
          <article
            className={`grid grid-cols-1 items-center gap-7 lg:gap-16 ${
              isImageRight
                ? "lg:grid-cols-[minmax(0,1fr)_35rem]"
                : "lg:grid-cols-[35rem_minmax(0,1fr)]"
            }`}
          >
            <div
              className={`group relative aspect-[4/3.4] w-full overflow-hidden rounded-[1.375rem] shadow-[0_1.875rem_3.75rem_-2.25rem_rgba(10,10,14,0.7)] lg:aspect-auto lg:h-135 lg:rounded-[1.75rem] ${
                isImageRight ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <Image
                src={study.image}
                alt={study.company}
                fill
                sizes="(min-width: 1024px) 35rem, 100vw"
                loading="lazy"
                className="object-cover saturate-90 contrast-[1.03] transition-transform duration-1000 ease-out-expo group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,5,8,0.72)_0%,rgba(5,5,8,0)_50%),linear-gradient(160deg,rgba(139,0,13,0)_50%,rgba(139,0,13,0.28)_100%)]"
              />
              <span className="absolute top-4 left-[1.125rem] inline-flex h-[1.875rem] items-center rounded-full bg-ink/45 px-3 font-mono text-xs font-medium tracking-[0.08em] text-white uppercase backdrop-blur-md lg:top-[1.625rem] lg:left-7 lg:h-8 lg:px-3.5">
                {study.industry}
              </span>
              <div className="absolute bottom-[1.125rem] left-5 text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)] lg:bottom-[1.625rem] lg:left-8">
                <p className="font-display text-[3.25rem] font-semibold leading-none tracking-[-0.025em] lg:text-[4.5rem]">
                  {study.badge.value}
                </p>
                <p className="mt-2 font-mono text-xs font-medium tracking-[0.08em] text-white/80 uppercase lg:mt-2.5">
                  {study.badge.label}
                </p>
              </div>
            </div>

            <div className={isImageRight ? "lg:order-1" : "lg:order-2"}>
              <p className="flex items-center gap-3.5 font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                <span aria-hidden="true" className="h-[1.5px] w-7 bg-sky" />
                {storyLabel} {study.number}
              </p>
              <h2 className="mt-3.5 font-display text-[2.625rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:mt-3.5 lg:text-[3.25rem]">
                {study.company}
              </h2>
              <p className="mt-3.5 font-display text-[1.375rem] font-semibold leading-[1.3] tracking-[-0.015em] text-ink sm:text-[1.5rem]">
                {study.heading}
              </p>
              <blockquote className="mt-6 border-l-2 border-brand pl-5 lg:mt-7 lg:pl-6">
                <p className="font-display text-[1.125rem] font-medium leading-[1.5] tracking-[-0.005em] text-[#3F3F46]">
                  “{study.quote.text}”
                </p>
                <cite className="mt-3 block font-sans text-sm not-italic text-muted">
                  {study.quote.speaker} · {study.quote.role}
                </cite>
              </blockquote>
              <Link
                href={`/case-studies/${study.slug}`}
                className="group mt-6 inline-flex h-13 items-center gap-4 rounded-full bg-ink py-1 pl-6 pr-1 font-sans text-[0.9375rem] font-semibold text-white shadow-[0_18px_36px_-18px_rgba(10,10,11,0.7)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand lg:mt-[1.375rem]"
              >
                <span>{readStoryLabel}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-brand">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
