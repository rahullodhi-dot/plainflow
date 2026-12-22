import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudiesPageContent, CaseStudyDetail } from "@/types";

interface CaseStudyResultsProps {
  labels: CaseStudiesPageContent["resultsStrip"];
  detail: CaseStudyDetail;
}

/**
 * Results strip on a single case study page, between the hero and the article.
 * The outcome as a heading, then three ruled columns: each new result with the old
 * situation below it. Columns stack into rows on phones.
 * Everything comes from the study itself: after[0] is paired with before[0], and so on.
 */
export function CaseStudyResults({ labels, detail }: CaseStudyResultsProps) {
  return (
    <section aria-labelledby="results-title" className="bg-white pt-11 lg:pt-24 lg:pb-6">
      <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <Reveal>
          <Eyebrow dashes="start" dashClassName="w-6 lg:w-7 bg-brand lg:bg-sky">
            {labels.eyebrow}
          </Eyebrow>
          <h2
            id="results-title"
            className="mt-3.5 max-w-[56.25rem] font-display text-[1.625rem] leading-[1.25] font-semibold tracking-[-0.02em] text-balance text-ink sm:text-[2.125rem] lg:text-4xl"
          >
            {detail.outcomeStatement}
          </h2>
        </Reveal>

        <Reveal
          delay={100}
          className="mt-[1.375rem] grid grid-cols-1 lg:mt-9 lg:grid-cols-3 lg:border-t-[1.5px] lg:border-body"
        >
          {detail.after.map((result, index) => (
            <div
              key={result}
              className={index > 0
                ? "group border-t border-line py-[1.375rem] lg:border-t-0 lg:border-l lg:border-line lg:px-[1.875rem] lg:pt-7 lg:pb-1"
                : "group border-t-[1.5px] border-body py-[1.375rem] lg:border-t-0 lg:pr-[1.875rem] lg:pt-7 lg:pb-1"}
            >
              <p className="mb-3 font-display text-[3.5rem] leading-none font-bold tracking-[-0.04em] text-ink group-first:text-brand lg:mb-[1.375rem] lg:text-[5.25rem]">
                {detail.outcomeStats[index]}
              </p>
              <h3 className="font-display text-[1.1875rem] leading-[1.25] font-semibold text-ink lg:text-[1.375rem] lg:tracking-[-0.01em]">
                {result}
              </h3>
              <p className="mt-2 text-sm text-muted lg:mt-3 lg:text-[0.9375rem] lg:leading-[1.55]">
                {labels.beforeLabel} {detail.before[index]}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
