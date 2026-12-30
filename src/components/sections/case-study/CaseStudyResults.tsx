import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { CaseStudyDetail } from "@/types";

interface CaseStudyResultsProps {
  label: string;
  results: CaseStudyDetail["keyResults"];
}

/** Results longer than this many characters switch the whole row to a smaller size. */
const longestLargeValue = 9;

/**
 * Key results on a single case study page, between the hero and the story.
 * Three or four ruled, centered columns on desktop, stacked rows on phones.
 */
export function CaseStudyResults({ label, results }: CaseStudyResultsProps) {
  const hasLongValue = results.some((result) => result.value.length > longestLargeValue);

  return (
    <section aria-labelledby="results-title" className="bg-white pt-10 lg:pt-14">
      <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <Reveal>
          <h2
            id="results-title"
            className="flex items-center gap-3.5 font-mono text-sm font-medium tracking-[0.08em] text-sky-deep uppercase before:h-[0.09375rem] before:w-7 before:bg-sky"
          >
            {label}
          </h2>
        </Reveal>

        <Reveal
          delay={100}
          className={cn(
            "mt-5 grid grid-cols-1 border-t-[0.09375rem] border-body sm:grid-cols-2 lg:mt-6",
            results.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {results.map((result) => (
            <div
              key={result.label}
              className="border-b border-line px-4 py-5 text-center last:border-b-0 lg:border-b-0 lg:border-l lg:px-6 lg:pt-7 lg:pb-1 lg:first:border-l-0"
            >
              <p
                className={cn(
                  "font-display font-bold text-ink",
                  hasLongValue
                    ? "text-2xl leading-[1.2] tracking-[-0.02em]"
                    : "text-[2.75rem] leading-none tracking-[-0.03em] lg:text-[3rem]",
                )}
              >
                {result.value}
              </p>
              <p className="mt-2.5 text-base leading-[1.45] text-body">{result.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
