import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudiesPageContent, CaseStudyDetail, CaseStudyItem, CaseStudyPoint } from "@/types";

interface CaseStudyArticleProps {
  study: CaseStudyItem;
  detail: CaseStudyDetail;
  labels: CaseStudiesPageContent["article"];
}

/** Section ids, shared with the side rail so its links scroll to the right place. */
export const caseStudySectionIds = {
  impact: "cd-im",
  quote: "cd-qu",
  challenge: "cd-ch",
  approach: "cd-ap",
  outcome: "cd-out",
} as const;

const minorLabelClasses = "font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase";

/** Paragraphs of story text. */
function StoryText({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="mt-4 space-y-4 text-base leading-[1.75] text-body lg:mt-5">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

/** Bulleted list where each point has a short title and a sentence or two below it. */
function PointList({ points }: { points: CaseStudyPoint[] }) {
  return (
    <ul className="mt-4.5 grid gap-5">
      {points.map((point) => (
        <li key={point.title} className="flex gap-3.5 text-base leading-[1.7] text-body">
          <span aria-hidden="true" className="mt-2.75 size-2 flex-none rounded-full bg-brand" />
          <div>
            <p className="mb-1 font-display text-lg leading-snug font-semibold text-ink">{point.title}</p>
            <p>{point.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** One section of the story: eyebrow, heading, then its content. */
function StorySection({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 [&+section]:mt-14 lg:[&+section]:mt-24">
      <Reveal>
        <Eyebrow dashes="start">{eyebrow}</Eyebrow>
        <h2 className="heading-section mt-3.5 text-balance text-ink">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}

/**
 * The story on a single case study page (/case-studies/[slug]), next to the side rail.
 * Order: impact, customer quote, challenge, approach with what the team uncovered,
 * then the before and after table.
 */
export function CaseStudyArticle({ study, detail, labels }: CaseStudyArticleProps) {
  const { impact, challenge, approach, outcome } = labels;

  return (
    <article className="max-w-[47.5rem]">
      <StorySection id={caseStudySectionIds.impact} eyebrow={impact.eyebrow} title={impact.title}>
        <StoryText paragraphs={detail.impact} />
      </StorySection>

      <figure
        id={caseStudySectionIds.quote}
        className="mt-8 mb-14 scroll-mt-28 rounded-[1.375rem] bg-ink bg-[radial-gradient(40%_70%_at_100%_0%,rgba(139,0,13,0.45),rgba(139,0,13,0)_70%)] px-6 py-8 text-white sm:px-9 lg:mb-22 lg:rounded-[1.75rem] lg:px-11 lg:py-10"
      >
        <blockquote className="font-display text-xl leading-[1.45] font-medium tracking-[-0.01em] sm:text-2xl sm:leading-[1.45]">
          “{study.quote.fullText}”
        </blockquote>
        <figcaption className="mt-5 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-10 flex-none items-center justify-center rounded-full bg-brand-bright/16 font-mono text-xs font-semibold text-brand-bright"
          >
            {detail.customerTag}
          </span>
          <div>
            <p className="text-base font-semibold">{study.quote.role}</p>
            <p className="text-sm text-white/65">{study.sector}</p>
          </div>
        </figcaption>
      </figure>

      <StorySection id={caseStudySectionIds.challenge} eyebrow={challenge.eyebrow} title={challenge.title}>
        <StoryText paragraphs={detail.challengeParagraphs} />
        <h3 className={`mt-9 ${minorLabelClasses}`}>{challenge.messyPartsLabel}</h3>
        <PointList points={detail.messyParts} />
      </StorySection>

      <StorySection id={caseStudySectionIds.approach} eyebrow={approach.eyebrow} title={approach.title}>
        {/* Numbered steps joined by a vertical line */}
        <ol className="relative mt-6 grid gap-2 before:absolute before:top-7 before:bottom-7 before:left-[1.3125rem] before:w-0.5 before:bg-gradient-to-b before:from-sky-soft before:to-sky lg:mt-9 lg:gap-4.5 lg:before:left-[1.6875rem]">
          {detail.steps.map((step) => (
            <li
              key={step.number}
              className="group relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-4 py-3 lg:grid-cols-[3.5rem_minmax(0,1fr)] lg:gap-5.5 lg:rounded-[1.25rem] lg:py-5.5 lg:pr-6.5 lg:transition-[background-color,transform] lg:duration-500 lg:ease-out-expo lg:hover:translate-x-1.5 lg:hover:bg-mist"
            >
              <span className="relative z-10 flex size-11 items-center justify-center rounded-full bg-white font-mono text-base font-medium text-brand shadow-[inset_0_0_0_0.09375rem_#F0D6D8,0_0.625rem_1.5rem_-0.875rem_rgba(139,0,13,0.5)] transition-colors duration-400 group-hover:bg-brand group-hover:text-white lg:size-14">
                {step.number}
              </span>
              <div>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-ink lg:text-2xl">{step.title}</h3>
                <p className="mt-2 text-base leading-[1.65] text-body">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-7 rounded-[1.25rem] bg-mist p-6 shadow-[inset_0_0_0_0.0625rem_var(--color-mist-line)] lg:px-7.5 lg:py-7">
          <h3 className={minorLabelClasses}>{approach.uncoveredLabel}</h3>
          <div className="mt-3 space-y-3 text-base leading-[1.75] text-body">
            {detail.uncovered.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {detail.uncoveredPoints && <PointList points={detail.uncoveredPoints} />}
        </div>
      </StorySection>

      <StorySection id={caseStudySectionIds.outcome} eyebrow={outcome.eyebrow} title={outcome.title}>
        {/* One row per area. Phones stack each row with its own labels. */}
        <div
          role="table"
          aria-label={outcome.title}
          className="mt-6 overflow-hidden rounded-[1.25rem] text-base leading-normal shadow-[inset_0_0_0_0.0625rem_var(--color-mist-line)] lg:mt-8"
        >
          <div
            role="row"
            className="hidden bg-ink px-7 py-4 font-mono text-xs tracking-[0.08em] text-white uppercase sm:grid sm:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] sm:gap-6"
          >
            <span role="columnheader">{outcome.areaLabel}</span>
            <span role="columnheader">{outcome.beforeLabel}</span>
            <span role="columnheader">{outcome.afterLabel}</span>
          </div>
          {detail.comparison.map((row) => (
            <div
              key={row.area}
              role="row"
              className="grid gap-2.5 border-t border-mist-line px-5 py-5 sm:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] sm:gap-6 sm:px-7"
            >
              <span role="rowheader" className="font-display font-semibold text-ink">
                {row.area}
              </span>
              <span role="cell" className="text-body">
                <span className="mb-0.5 block font-mono text-xs tracking-[0.08em] text-muted uppercase sm:hidden">
                  {outcome.beforeLabel}
                </span>
                {row.before}
              </span>
              <span role="cell" className="font-semibold text-brand">
                <span className="mb-0.5 block font-mono text-xs font-normal tracking-[0.08em] text-muted uppercase sm:hidden">
                  {outcome.afterLabel}
                </span>
                {row.after}
              </span>
            </div>
          ))}
        </div>
      </StorySection>
    </article>
  );
}
