import { cn } from "@/lib/utils";
import type { BlogArticleHero } from "@/types";

/** Dark band under the article header: a two-line headline and a small bar chart. */
export function BlogArticleHeroBand({ hero }: { hero: BlogArticleHero }) {
  const { eyebrow, lead, highlight, bars, source } = hero;

  return (
    <section className="bg-white px-5 pt-6 sm:px-8 sm:pt-9 lg:px-20">
      <div className="mx-auto max-w-[80rem]">
        <figure
          aria-label={source}
          className="relative grid grid-cols-1 items-center gap-7 overflow-hidden rounded-[1.375rem] bg-[radial-gradient(60%_120%_at_100%_0%,rgba(139,0,13,0.45),transparent_70%),radial-gradient(50%_80%_at_0%_100%,rgba(78,159,216,0.18),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] px-5 py-6 text-white shadow-[0_2.5rem_3.75rem_-1.875rem_rgba(10,10,11,0.45)] sm:rounded-[1.75rem] sm:px-10 sm:py-8 lg:h-[18.75rem] lg:grid-cols-[minmax(0,1fr)_27.5rem] lg:gap-15 lg:px-15 lg:py-0"
        >
          {/* Left Text */}
          <div>
            <p className="flex items-center gap-3.5 font-mono text-xs font-medium tracking-[0.1em] uppercase text-sky-soft">
              <span aria-hidden="true" className="h-[1.5px] w-7 bg-brand-bright" />
              <span>{eyebrow}</span>
            </p>
            <p className="mt-4 font-display text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:mt-5.5 lg:text-[3.25rem] lg:leading-[1.15]">
              {lead}
              <br />
              <span className="text-brand-bright">{highlight}</span>
            </p>
          </div>

          {/* Right Horizontal Comparison Chart */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {bars.map((bar) => (
              <div
                key={bar.label}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)_4rem] items-center gap-3 sm:grid-cols-[7.375rem_minmax(0,1fr)_4rem] sm:gap-4"
              >
                <span className="font-mono text-xs text-white/82 sm:text-[0.8125rem]">{bar.label}</span>
                <div className="h-6 overflow-hidden rounded-lg bg-white/[0.07] sm:h-7">
                  <span
                    className={cn("block h-full rounded-lg", bar.highlight ? "bg-brand-bright" : "bg-sky-soft")}
                    style={{ width: `${bar.percent}%` }}
                  />
                </div>
                <span
                  className={cn(
                    "text-right font-mono text-sm",
                    bar.highlight ? "font-semibold text-white" : "font-medium text-sky-soft",
                  )}
                >
                  {bar.value}
                </span>
              </div>
            ))}

            <p className="mt-1 border-t border-white/12 pt-3.5 font-mono text-xs text-white/62">
              {source}
            </p>
          </div>
        </figure>
      </div>
    </section>
  );
}
