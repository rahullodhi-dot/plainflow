import { cn } from "@/lib/utils";
import type { BlogArticleHero } from "@/types";

/** Dark band under the article header: a two-line headline and a small bar chart. */
export function BlogArticleHeroBand({ hero }: { hero: BlogArticleHero }) {
  const { eyebrow, lead, highlight, bars, source } = hero;

  return (
    <section className="bg-white px-5 sm:px-8 lg:px-20 pt-8 sm:pt-10">
      <div className="mx-auto max-w-[90rem]">
        <figure
          aria-label={source}
          className="relative min-h-[18.75rem] overflow-hidden rounded-[1.75rem] p-8 sm:p-12 lg:px-14 lg:py-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_35rem] lg:gap-14 text-white bg-[radial-gradient(60%_100%_at_100%_0%,rgba(221,43,76,0.26),transparent_70%),radial-gradient(50%_80%_at_0%_100%,rgba(78,159,216,0.14),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] shadow-[0_3.125rem_5.625rem_-3.125rem_rgba(10,10,14,0.8),inset_0_0_0_1px_rgba(255,255,255,0.08)]"
        >
          {/* Left Text */}
          <div>
            <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.08em] uppercase text-sky-soft">
              <span aria-hidden="true" className="h-0.5 w-6 bg-brand-bright" />
              <span>{eyebrow}</span>
            </p>
            <p className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-white sm:text-4xl lg:text-[3.5rem]">
              {lead}
              <br />
              <span className="text-brand-bright">{highlight}</span>
            </p>
          </div>

          {/* Right Horizontal Comparison Chart */}
          <div className="flex flex-col gap-4">
            {bars.map((bar) => (
              <div
                key={bar.label}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)_4.25rem] items-center gap-3.5"
              >
                <span className="font-mono text-xs text-white/70">{bar.label}</span>
                <div className="h-7.5 rounded-lg bg-white/[0.06] p-0.5">
                  <span
                    className={cn("block h-full rounded-md", bar.highlight ? "bg-brand-bright" : "bg-sky-soft")}
                    style={{ width: `${bar.percent}%` }}
                  />
                </div>
                <span
                  className={cn(
                    "text-right font-mono text-base",
                    bar.highlight ? "font-semibold text-white" : "font-medium text-sky-soft",
                  )}
                >
                  {bar.value}
                </span>
              </div>
            ))}

            <p className="mt-1 border-t border-white/12 pt-3.5 font-mono text-xs text-white/60">
              {source}
            </p>
          </div>
        </figure>
      </div>
    </section>
  );
}
