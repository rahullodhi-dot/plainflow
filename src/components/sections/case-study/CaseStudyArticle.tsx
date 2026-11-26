import Image from "next/image";
import { Check, Minus, Play } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudyItem } from "@/types";

interface CaseStudyArticleProps {
  study: CaseStudyItem;
}

/**
 * Main article content for an individual Case Study.
 * Implements The Challenge, The Approach timeline, The Outcome Before/After comparison,
 * Pull quote testimonial, and the Customer Video card matching CaseStudy.dc.html.
 */
export function CaseStudyArticle({ study }: CaseStudyArticleProps) {
  const { company, quote, metrics, detail } = study;

  if (!detail) return null;

  return (
    <article className="max-w-[47.5rem]">
      {/* 1. The Challenge */}
      <section id="cd-ch" className="scroll-mt-28">
        <Reveal>
          <div>
            <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-deep">
              The challenge
            </Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              Where things stood.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-body sm:text-lg">
              {detail.challengeParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. The Approach */}
      <section id="cd-ap" className="mt-20 scroll-mt-28 sm:mt-24">
        <Reveal>
          <div>
            <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-deep">
              The approach
            </Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              How Plainflow helped.
            </h2>

            {/* Vertical Step Timeline */}
            <div className="relative mt-10 space-y-8 pl-10 before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-line">
              {detail.steps.map((step) => (
                <div key={step.number} className="relative group">
                  {/* Step Number Dot */}
                  <div className="absolute -left-10 top-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-sky-soft bg-white font-mono text-xs font-semibold text-brand shadow-sm">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-sans text-base leading-relaxed text-body">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. The Outcome */}
      <section id="cd-out" className="mt-20 scroll-mt-28 sm:mt-24">
        <Reveal>
          <div>
            <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-deep">
              The outcome
            </Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              What changed.
            </h2>

            {/* Big Outcome Banner */}
            <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-sky-soft/40 bg-gradient-to-r from-sky-soft/20 via-sky-soft/10 to-transparent p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
              <span className="shrink-0 font-display text-3xl font-bold tracking-tight text-brand sm:text-4xl lg:text-[2.75rem]">
                {metrics[2]?.value || "4 days"}
              </span>
              <p className="font-sans text-base leading-relaxed text-ink sm:text-lg">
                {detail.outcomeStatement}
              </p>
            </div>

            {/* Before / After Comparison Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
              {/* Before Card */}
              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  Before Plainflow
                </p>
                <ul className="mt-4 space-y-3.5">
                  {detail.before.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-body">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-muted shadow-xs">
                        <Minus className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* With Plainflow Card */}
              <div className="rounded-2xl border border-sky-soft/60 bg-ink p-6 text-white shadow-lg sm:p-7">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-sky-soft">
                  With Plainflow
                </p>
                <ul className="mt-4 space-y-3.5">
                  {detail.after.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-white/90">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-white">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pull Quote Card */}
            <figure className="relative mt-8 overflow-hidden rounded-2xl bg-ink p-7 text-white sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.35),transparent)]"
              />
              <blockquote className="relative z-10 font-sans text-lg font-medium leading-relaxed sm:text-xl">
                “{quote.text}”
              </blockquote>
              <figcaption className="relative z-10 mt-6 flex items-center gap-3.5 border-t border-white/15 pt-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/20 font-mono text-xs font-semibold text-brand-bright">
                  {detail.customerTag}
                </span>
                <div>
                  <p className="font-sans text-sm font-semibold text-white">
                    {quote.role}
                  </p>
                  <p className="font-sans text-xs text-white/60">
                    {company}
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </section>

      {/* 4. In Their Words */}
      <section id="cd-vo" className="mt-20 scroll-mt-28 sm:mt-24">
        <Reveal>
          <div>
            <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-deep">
              In their words
            </Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              {detail.videoTitle}
            </h2>

            {/* Video Player Card */}
            <div className="group relative mt-7 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-ink shadow-xl">
              <Image
                src={detail.videoPoster}
                alt={detail.videoTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 47.5rem"
                className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"
              />

              {/* Status Chip */}
              <span className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-xs text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-bright animate-pulse" />
                <span>Video case study</span>
              </span>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white shadow-2xl backdrop-blur-md transition-all group-hover:scale-110 group-hover:bg-brand">
                  <Play className="h-6 w-6 fill-current translate-x-0.5" />
                </span>
              </div>

              {/* Caption in bottom left */}
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-sans text-base font-semibold">
                  {quote.role}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-white/70">
                  {company}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
