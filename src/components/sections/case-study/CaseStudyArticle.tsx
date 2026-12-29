import Image from "next/image";
import { Play } from "lucide-react";
import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudiesPageContent, CaseStudyItem } from "@/types";

type ArticleLabels = CaseStudiesPageContent["article"];

interface CaseStudyArticleProps {
  study: CaseStudyItem;
  labels: ArticleLabels;
}

/** Section ids, shared with the side rail so its links scroll to the right place. */
export const caseStudySectionIds = {
  impact: "cd-im",
  challenge: "cd-ch",
  approach: "cd-ap",
  uncovered: "cd-un",
  outcome: "cd-out",
  voices: "cd-vo",
} as const;

const paragraphClasses =
  "mt-4 space-y-4 text-base leading-[1.7] text-body sm:text-[1.0625rem] lg:mt-5 lg:space-y-5 lg:text-lg lg:leading-[1.75]";

/** One section of the story: eyebrow, heading, then its content. */
function StorySection({
  id,
  eyebrow,
  title,
  first = false,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  first?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={first ? "scroll-mt-28" : "mt-14 scroll-mt-28 lg:mt-24"}>
      <Reveal>
        <div>
          <Eyebrow dashes="start" dashClassName="w-6 lg:w-7 bg-brand lg:bg-sky">
            {eyebrow}
          </Eyebrow>
          <h2 className="mt-3.5 font-display text-[1.75rem] leading-[1.18] font-semibold tracking-[-0.02em] text-balance text-ink sm:text-[2.125rem] lg:text-4xl lg:leading-[1.15]">
            {title}
          </h2>
          {children}
        </div>
      </Reveal>
    </section>
  );
}

/**
 * The story on a single case study page (/case-studies/[slug]), next to the side rail.
 * Follows the case study document: impact, challenge with the messy parts, approach,
 * what the team uncovered, a before and after table with the quote, then the video.
 */
export function CaseStudyArticle({ study, labels }: CaseStudyArticleProps) {
  const { quote, detail } = study;

  if (!detail) return null;

  return (
    <article className="max-w-[47.5rem]">
      <StorySection id={caseStudySectionIds.impact} eyebrow={labels.impact.eyebrow} title={labels.impact.title} first>
        <div className={paragraphClasses}>
          {detail.impact.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </StorySection>

      <StorySection id={caseStudySectionIds.challenge} eyebrow={labels.challenge.eyebrow} title={labels.challenge.title}>
        <div className={paragraphClasses}>
          {detail.challengeParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-7 rounded-[1.25rem] bg-[#FBF4F5] px-5 py-6 shadow-[inset_0.1875rem_0_0_var(--color-brand)] lg:mt-9 lg:rounded-3xl lg:px-8 lg:py-7">
          <p className="font-mono text-xs tracking-[0.08em] text-brand uppercase">
            {labels.challenge.messyPartsLabel}
          </p>
          <ul className="mt-4 grid gap-3.5">
            {detail.messyParts.map((part) => (
              <li key={part} className="flex items-start gap-3 text-[0.9375rem] leading-[1.6] text-body lg:text-base">
                <span aria-hidden="true" className="mt-2.5 size-1.5 flex-none rounded-full bg-brand" />
                <span>{part}</span>
              </li>
            ))}
          </ul>
        </div>
      </StorySection>

      <StorySection id={caseStudySectionIds.approach} eyebrow={labels.approach.eyebrow} title={labels.approach.title}>
        {/* Vertical step timeline */}
        <div className="relative mt-6 grid gap-2 before:absolute before:top-[1.375rem] before:bottom-[1.375rem] before:left-[1.3125rem] before:w-0.5 before:bg-[#F0D6D8] lg:mt-9 lg:gap-[1.125rem] lg:before:top-7 lg:before:bottom-7 lg:before:left-[1.6875rem] lg:before:bg-surface-strong">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-7 bottom-7 left-[1.6875rem] hidden w-0.5 bg-gradient-to-b from-sky-soft to-sky lg:block"
          />
          {detail.steps.map((step) => (
            <div
              key={step.number}
              className="group relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-4 py-3 lg:grid-cols-[3.5rem_minmax(0,1fr)] lg:gap-[1.375rem] lg:rounded-[1.25rem] lg:py-[1.375rem] lg:pr-[1.625rem] lg:pl-0 lg:transition-[background-color,transform] lg:duration-500 lg:ease-out-expo lg:hover:translate-x-1.5 lg:hover:bg-[#F7F7F8]"
            >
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
      </StorySection>

      <StorySection id={caseStudySectionIds.uncovered} eyebrow={labels.uncovered.eyebrow} title={labels.uncovered.title}>
        <div className={paragraphClasses}>
          {detail.uncovered.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </StorySection>

      <StorySection id={caseStudySectionIds.outcome} eyebrow={labels.outcome.eyebrow} title={labels.outcome.title}>
        {/* Headline result */}
        <div className="mt-[1.375rem] rounded-[1.25rem] bg-[linear-gradient(90deg,#EAF2FB,#fff)] px-[1.375rem] py-[1.625rem] shadow-[inset_0_0_0_0.0625rem_#DCEAF6] lg:mt-5 lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-7 lg:rounded-3xl lg:px-[2.125rem] lg:py-[1.625rem]">
          <p className="font-display text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.03em] text-brand lg:text-[2.75rem] lg:leading-none lg:whitespace-nowrap">
            {detail.outcomeStats[0]}
          </p>
          <span className="mt-3 block font-sans text-base leading-[1.6] text-body lg:mt-0 lg:text-lg">
            {detail.outcomeStatement}
          </span>
        </div>

        {/* Before and after, one row per area. Phones stack each row with its own labels. */}
        <div role="table" className="mt-4 overflow-hidden rounded-[1.25rem] shadow-[inset_0_0_0_0.0625rem_#EDEDEF] lg:mt-[1.125rem] lg:rounded-3xl">
          <div role="row" className="hidden bg-ink px-6 py-3.5 font-mono text-xs tracking-[0.08em] uppercase sm:grid sm:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)] sm:gap-6">
            <span role="columnheader" className="text-white/60">{labels.outcome.areaLabel}</span>
            <span role="columnheader" className="text-white/60">{labels.outcome.beforeLabel}</span>
            <span role="columnheader" className="text-sky-soft">{labels.outcome.afterLabel}</span>
          </div>
          {detail.comparison.map((row) => (
            <div
              key={row.area}
              role="row"
              className="grid gap-2 border-t border-line px-5 py-4.5 first:border-t-0 sm:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)] sm:gap-6 sm:px-6 sm:first:border-t-0"
            >
              <span role="rowheader" className="font-display text-base font-semibold text-ink">
                {row.area}
              </span>
              <span role="cell" className="text-[0.9375rem] leading-[1.55] text-muted">
                <span className="block font-mono text-[0.6875rem] tracking-[0.08em] uppercase sm:hidden">
                  {labels.outcome.beforeLabel}
                </span>
                {row.before}
              </span>
              <span role="cell" className="text-[0.9375rem] leading-[1.55] text-ink">
                <span className="block font-mono text-[0.6875rem] tracking-[0.08em] text-success uppercase sm:hidden">
                  {labels.outcome.afterLabel}
                </span>
                {row.after}
              </span>
            </div>
          ))}
        </div>

        {/* Pull quote */}
        <figure className="mt-10 overflow-hidden rounded-[1.375rem] bg-ink bg-[radial-gradient(50%_70%_at_100%_0%,rgba(139,0,13,0.45),rgba(139,0,13,0)_70%)] px-6 py-8 text-white sm:px-9 sm:py-10 lg:mt-4 lg:rounded-[1.75rem] lg:bg-[radial-gradient(40%_70%_at_100%_0%,rgba(139,0,13,0.45),rgba(139,0,13,0)_70%)] lg:px-[2.125rem] lg:py-[1.625rem]">
          <blockquote className="font-display text-[1.375rem] leading-[1.38] font-medium sm:text-[1.625rem] lg:text-[1.375rem] lg:leading-[1.35] lg:tracking-[-0.01em]">
            “{quote.text}”
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3 lg:mt-4">
            <span className="flex h-[2.375rem] w-[2.375rem] flex-none items-center justify-center rounded-full bg-[#DD2B4C]/16 font-mono text-xs font-semibold text-brand-bright lg:h-10 lg:w-10">
              {detail.customerTag}
            </span>
            <div>
              <p className="font-sans text-[0.9375rem] font-semibold text-white lg:text-base">{quote.speaker}</p>
              <p className="font-sans text-[0.8125rem] text-white/65 lg:text-sm">{quote.role}</p>
            </div>
          </figcaption>
        </figure>
      </StorySection>

      <StorySection id={caseStudySectionIds.voices} eyebrow={labels.voices.eyebrow} title={detail.videoTitle}>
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

          <span className="absolute top-3.5 left-3.5 inline-flex h-[1.625rem] items-center gap-2 rounded-full bg-ink/50 px-2.5 font-mono text-[0.6875rem] text-white shadow-[inset_0_0_0_0.0625rem_rgba(255,255,255,0.2)] lg:top-[1.375rem] lg:left-6 lg:h-7 lg:px-3 lg:text-xs lg:tracking-[0.04em]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
            <span>{labels.voices.chipLabel}</span>
          </span>

          <button
            type="button"
            aria-label={labels.voices.playLabel}
            className="animate-play-ring absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/16 text-white shadow-[inset_0_0_0_0.0625rem_rgba(255,255,255,0.3)] backdrop-blur-[10px] transition-all duration-600 ease-out-expo group-hover:scale-[1.08] group-hover:bg-brand/85 lg:h-24 lg:w-24"
          >
            <Play className="h-6 w-6 translate-x-0.5 fill-current lg:h-[1.875rem] lg:w-[1.875rem]" />
          </button>

          <div className="absolute bottom-3.5 left-[1.125rem] text-white lg:bottom-6 lg:left-7">
            <p className="font-sans text-[0.9375rem] font-semibold lg:text-base">{quote.speaker}</p>
            <p className="mt-[0.1875rem] font-mono text-xs tracking-[0.06em] text-white/70 uppercase lg:mt-1 lg:tracking-[0.08em]">
              {quote.role}
            </p>
          </div>
        </div>
      </StorySection>
    </article>
  );
}
