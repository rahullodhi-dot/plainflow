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
    <section aria-labelledby="results-title" className="bg-white pt-12 sm:pt-14 lg:pt-18">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-20">
        <Reveal>
          <Eyebrow dashes="start">{labels.eyebrow}</Eyebrow>
          <h2
            id="results-title"
            className="mt-3.5 max-w-[42ch] font-display text-[1.375rem] leading-[1.22] font-semibold tracking-[-0.02em] text-pretty text-ink sm:text-2xl lg:text-[1.875rem]"
          >
            {detail.outcomeStatement}
          </h2>
        </Reveal>

        <Reveal
          delay={100}
          className="mt-6 grid divide-y divide-line border-t-2 border-ink sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-7.5"
        >
          {detail.after.map((result, index) => (
            <div
              key={result}
              className="group py-5 sm:px-5 sm:pt-6 sm:pb-1 sm:first:pl-0 sm:last:pr-0 lg:px-7"
            >
              <h3 className="font-display text-[1.375rem] leading-[1.15] font-semibold tracking-[-0.02em] text-balance text-ink group-first:text-brand lg:text-[1.75rem]">
                {result}
              </h3>
              <p className="mt-3 text-sm leading-[1.55] text-balance text-[#4A4A52]">
                <span className="font-medium text-muted">{labels.beforeLabel}</span>{" "}
                {detail.before[index]}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
