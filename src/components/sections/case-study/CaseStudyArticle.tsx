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
            <Eyebrow dashes="start" dashClassName="w-6 lg:w-7 bg-brand lg:bg-sky">
              The challenge
            </Eyebrow>
            <h2 className="mt-3.5 font-display text-[1.75rem] leading-[1.18] font-semibold tracking-[-0.02em] text-ink sm:text-[2.125rem] lg:text-4xl lg:leading-[1.15] text-balance">
              Where things stood.
            </h2>
            <div className="mt-4 space-y-4 text-base leading-[1.7] text-body sm:text-[1.0625rem] lg:mt-5 lg:space-y-5 lg:text-lg lg:leading-[1.75]">
              {detail.challengeParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. The Approach */}
      <section id="cd-ap" className="mt-14 scroll-mt-28 lg:mt-24">
        <Reveal>
          <div>
            <Eyebrow dashes="start" dashClassName="w-6 lg:w-7 bg-brand lg:bg-sky">
              The approach
            </Eyebrow>
            <h2 className="mt-3.5 font-display text-[1.75rem] leading-[1.18] font-semibold tracking-[-0.02em] text-ink sm:text-[2.125rem] lg:text-4xl lg:leading-[1.15] text-balance">
              How Plainflow helped.
            </h2>

            {/* Vertical Step Timeline */}
            <div className="relative mt-6 grid gap-2 before:absolute before:left-[1.3125rem] before:top-[1.375rem] before:bottom-[1.375rem] before:w-0.5 before:bg-[#F0D6D8] lg:mt-9 lg:gap-[1.125rem] lg:before:left-[1.6875rem] lg:before:top-7 lg:before:bottom-7 lg:before:bg-surface-strong">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-7 bottom-7 left-[1.6875rem] hidden w-0.5 bg-gradient-to-b from-sky-soft to-sky lg:block"
              />
              {detail.steps.map((step) => (
                <div
                  key={step.number}
                  className="group relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-4 py-3 lg:grid-cols-[3.5rem_minmax(0,1fr)] lg:gap-[1.375rem] lg:rounded-[1.25rem] lg:py-[1.375rem] lg:pr-[1.625rem] lg:pl-0 lg:transition-[background-color,transform] lg:duration-500 lg:ease-out-expo lg:hover:translate-x-1.5 lg:hover:bg-[#F7F7F8]"
                >
                  {/* Step Number Circle */}
                  <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-brand font-mono text-[0.8125rem] font-medium text-white shadow-[0_0_0_0.3125rem_#fff] lg:h-14 lg:w-14 lg:bg-white lg:text-[0.9375rem] lg:text-brand lg:shadow-[inset_0_0_0_0.09375rem_#F0D6D8,0_0.625rem_1.5rem_-0.875rem_rgba(139,0,13,0.5)] lg:transition-colors lg:duration-400 lg:group-hover:bg-brand lg:group-hover:text-white">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="mt-2 font-display text-[1.1875rem] font-semibold text-ink lg:mt-1.5 lg:text-[1.375rem]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[0.9375rem] leading-[1.6] text-[#4A4A52] lg:mt-2 lg:text-base lg:leading-[1.65]">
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
      <section id="cd-out" className="mt-14 scroll-mt-28 lg:mt-24">
        <Reveal>
          <div>
            <Eyebrow dashes="start" dashClassName="w-6 lg:w-7 bg-brand lg:bg-sky">
              The outcome
            </Eyebrow>
            <h2 className="mt-3.5 font-display text-[1.75rem] leading-[1.18] font-semibold tracking-[-0.02em] text-ink sm:text-[2.125rem] lg:text-4xl lg:leading-[1.15] text-balance">
              What changed.
            </h2>

            {/* Big Outcome Banner */}
            <div className="mt-[1.375rem] rounded-[1.25rem] bg-[linear-gradient(90deg,#EAF2FB,#fff)] px-[1.375rem] py-[1.625rem] shadow-[inset_0_0_0_0.0625rem_#DCEAF6] lg:mt-5 lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-7 lg:rounded-3xl lg:px-[2.125rem] lg:py-[1.625rem]">
              <p className="font-display text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.03em] text-brand lg:text-[2.75rem] lg:leading-none lg:whitespace-nowrap">
                {metrics[2]?.value || "4 days"}
              </p>
              <span className="mt-3 block font-sans text-base leading-[1.6] text-body lg:mt-0 lg:text-lg">
                {detail.outcomeStatement}
              </span>
            </div>

            {/* Before / After Comparison Grid */}
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-[1.125rem] lg:gap-[1.125rem]">
              {/* Before Card */}
              <div className="rounded-[1.25rem] bg-[#F7F7F8] px-5 py-[1.375rem] text-[#4A4A52] shadow-[inset_0_0_0_0.0625rem_#EDEDEF] lg:rounded-3xl lg:px-[1.625rem] lg:pt-6 lg:pb-[1.375rem]">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  Before Plainflow
                </p>
                <ul className="mt-3.5 grid gap-3 lg:gap-2.5">
                  {detail.before.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[0.9375rem] leading-[1.5]">
                      <span className="mt-[0.1875rem] flex h-5 w-5 flex-none items-center justify-center rounded-full bg-line text-muted">
                        <Minus className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* With Plainflow Card */}
              <div className="rounded-[1.25rem] bg-[linear-gradient(160deg,#1A1A1F,#0A0A0B)] px-5 py-[1.375rem] text-white shadow-[0_2.5rem_4.375rem_-2.5rem_rgba(10,10,14,0.7)] lg:rounded-3xl lg:px-[1.625rem] lg:pt-6 lg:pb-[1.375rem]">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-sky-soft">
                  With Plainflow
                </p>
                <ul className="mt-3.5 grid gap-3 lg:gap-2.5">
                  {detail.after.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[0.9375rem] leading-[1.5]">
                      <span className="mt-[0.1875rem] flex h-5 w-5 flex-none items-center justify-center rounded-full bg-success text-white">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pull Quote Card */}
            <figure className="mt-10 overflow-hidden rounded-[1.375rem] bg-ink bg-[radial-gradient(50%_70%_at_100%_0%,rgba(139,0,13,0.45),rgba(139,0,13,0)_70%)] px-6 py-8 text-white sm:px-9 sm:py-10 lg:mt-4 lg:rounded-[1.75rem] lg:bg-[radial-gradient(40%_70%_at_100%_0%,rgba(139,0,13,0.45),rgba(139,0,13,0)_70%)] lg:px-[2.125rem] lg:py-[1.625rem]">
              <blockquote className="font-display text-[1.375rem] leading-[1.38] font-medium sm:text-[1.625rem] lg:text-[1.375rem] lg:leading-[1.35] lg:tracking-[-0.01em]">
                “{quote.text}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 lg:mt-4">
                <span className="flex h-[2.375rem] w-[2.375rem] flex-none items-center justify-center rounded-full bg-[#DD2B4C]/16 font-mono text-xs font-semibold text-brand-bright lg:h-10 lg:w-10">
                  {detail.customerTag}
                </span>
                <div>
                  <p className="font-sans text-[0.9375rem] font-semibold text-white lg:text-base">
                    {quote.role}
                  </p>
                  <p className="font-sans text-[0.8125rem] text-white/65 lg:text-sm">
                    {company}
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </section>

      {/* 4. In Their Words */}
      <section id="cd-vo" className="mt-14 scroll-mt-28 lg:mt-24">
        <Reveal>
          <div>
            <Eyebrow dashes="start" dashClassName="w-6 lg:w-7 bg-brand lg:bg-sky">
              In their words
            </Eyebrow>
            <h2 className="mt-3.5 font-display text-[1.75rem] leading-[1.18] font-semibold tracking-[-0.02em] text-ink sm:text-[2.125rem] lg:text-4xl lg:leading-[1.15] text-balance">
              {detail.videoTitle}
            </h2>

            {/* Video Player Card */}
            <div className="group relative mt-[1.375rem] aspect-[16/11] w-full overflow-hidden rounded-[1.25rem] bg-ink lg:mt-[1.875rem] lg:aspect-auto lg:h-[23.75rem] lg:rounded-3xl">
              <Image
                src={detail.videoPoster}
                alt={detail.videoTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 47.5rem"
                className="animate-slow-zoom object-cover object-[50%_30%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,8,0.3),rgba(5,5,8,0.1)_40%,rgba(5,5,8,0.75))]"
              />

              {/* Status Chip */}
              <span className="absolute top-3.5 left-3.5 inline-flex h-[1.625rem] items-center gap-2 rounded-full bg-ink/50 px-2.5 font-mono text-[0.6875rem] text-white shadow-[inset_0_0_0_0.0625rem_rgba(255,255,255,0.2)] lg:top-[1.375rem] lg:left-6 lg:h-7 lg:px-3 lg:text-xs lg:tracking-[0.04em]">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
                <span>Video case study</span>
              </span>

              {/* Play Button */}
              <button
                type="button"
                aria-label="Play video"
                className="animate-play-ring absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/16 text-white shadow-[inset_0_0_0_0.0625rem_rgba(255,255,255,0.3)] backdrop-blur-[10px] transition-all duration-600 ease-out-expo group-hover:scale-[1.08] group-hover:bg-brand/85 lg:h-24 lg:w-24"
              >
                <Play className="h-6 w-6 translate-x-0.5 fill-current lg:h-[1.875rem] lg:w-[1.875rem]" />
              </button>

              {/* Caption in bottom left */}
              <div className="absolute bottom-3.5 left-[1.125rem] text-white lg:bottom-6 lg:left-7">
                <p className="font-sans text-[0.9375rem] font-semibold lg:text-base">
                  {quote.role}
                </p>
                <p className="mt-[0.1875rem] font-mono text-xs uppercase tracking-[0.06em] text-white/70 lg:mt-1 lg:tracking-[0.08em]">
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
