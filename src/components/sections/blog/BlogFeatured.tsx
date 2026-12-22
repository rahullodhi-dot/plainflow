import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { BlogFeaturedArticle } from "@/types";

interface BlogFeaturedProps {
  featured: BlogFeaturedArticle;
}

/** Featured article banner on /blog: a chart card on the left, title and author on the right. */
export function BlogFeatured({ featured }: BlogFeaturedProps) {
  const {
    slug,
    badge,
    category,
    date,
    readTime,
    title,
    description,
    author,
    detail,
  } = featured;
  // The chart card shows the same label, bars and tagline as the article's own page
  const chart = detail.hero;

  return (
    <section className="bg-white pb-12 lg:pb-[6.5rem]">
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <Reveal>
          <Link
            href={`/blog/${slug}`}
            className="group grid grid-cols-1 items-center lg:grid-cols-[42.5rem_minmax(0,1fr)] lg:gap-16"
          >
            {/* Left Column: chart card. Label and bars at the top, the tagline at the bottom */}
            <div
              aria-hidden="true"
              className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-[1.375rem] p-5 text-white sm:p-9 lg:min-h-[27.5rem] lg:gap-10 lg:rounded-[1.75rem] lg:px-14 lg:py-[3.25rem] bg-[radial-gradient(70%_90%_at_100%_0%,rgba(139,0,13,0.62),transparent_70%),radial-gradient(50%_70%_at_0%_100%,rgba(78,159,216,0.16),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] shadow-[0_1.875rem_3.75rem_-2.125rem_rgba(10,10,14,0.8)] lg:shadow-[0_3.125rem_5.625rem_-2.875rem_rgba(10,10,14,0.8),inset_0_0_0_1px_rgba(255,255,255,0.1)] transition-transform duration-500 ease-out-expo group-hover:scale-[1.01]"
            >
              {/* Subtle top edge highlight */}
              <div className="hidden lg:block absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(5,5,8,0.92)_0%,rgba(5,5,8,0.5)_42%,rgba(5,5,8,0.12)_75%,rgba(5,5,8,0.35)_100%)]" />

              <div className="relative">
                {/* Card eyebrow, with the reading time on the right on desktop */}
                <div className="flex items-center justify-between gap-4">
                  <p className="flex items-center gap-2.5 lg:gap-3.5 font-mono text-xs font-medium tracking-[0.08em] uppercase text-white/85">
                    <span className="h-[1.5px] w-[1.375rem] lg:w-7 bg-brand-bright" />
                    <span>{chart.eyebrow}</span>
                  </p>
                  <span className="hidden lg:inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-2 font-mono text-xs font-medium text-white backdrop-blur-md">
                    <span className="h-[7px] w-[7px] rounded-full bg-brand-bright" />
                    <span>{readTime}</span>
                  </span>
                </div>

                {/* The article's bar chart */}
                <div className="mt-4 grid grid-cols-[max-content_minmax(0,1fr)_max-content] items-center gap-x-3 gap-y-3 font-mono text-xs text-white/70 sm:mt-6 lg:mt-8 lg:text-[0.8125rem]">
                  {chart.bars.map((bar) => (
                    <div key={bar.label} className="contents">
                      <span>{bar.label}</span>
                      <div className="h-4 lg:h-[1.375rem] rounded-md bg-white/[0.07]">
                        <span
                          className={cn("block h-full rounded-md", bar.highlight ? "bg-brand-bright" : "bg-sky-soft")}
                          style={{ width: `${bar.percent}%` }}
                        />
                      </div>
                      <span className={cn("text-right", bar.highlight ? "text-white" : "text-sky-soft")}>{bar.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tagline */}
              <p className="relative font-display text-[1.75rem] leading-[1.06] font-semibold tracking-[-0.02em] text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)] sm:text-[2.75rem] lg:text-[3rem] lg:leading-[1.04] lg:tracking-[-0.025em]">
                {chart.lead}
                <br />
                <span className="text-brand-bright">{chart.highlight}</span>
              </p>
            </div>

            {/* Right Column: Editorial Copy */}
            <div className="mt-[1.375rem] lg:mt-0 flex flex-col justify-center">
              {/* Category & Date Metadata */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="inline-flex h-7 lg:h-[1.875rem] items-center gap-2 rounded-full bg-brand/[0.07] px-3 font-mono text-xs font-medium tracking-[0.08em] uppercase text-sky-dark shadow-[inset_0_0_0_1px_rgba(139,0,13,0.18)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {badge}
                </span>
                <span className="font-sans text-sm font-semibold text-ink">{category}</span>
                <span aria-hidden="true" className="hidden lg:inline-block h-[3px] w-[3px] rounded-full bg-[#A1A1AA]" />
                <time className="font-mono text-[0.8125rem] text-muted">{date}</time>
              </div>

              {/* Main Headline */}
              <h2 className="mt-4 lg:mt-[1.375rem] font-display text-[1.6875rem] leading-[1.2] font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-brand sm:text-[2.25rem] lg:text-[2.625rem] lg:leading-[1.16] lg:tracking-[-0.02em]">
                {title}
              </h2>

              {/* Summary Lead */}
              <p className="mt-3 lg:mt-5 font-sans text-base leading-[1.6] text-body lg:text-[1.0625rem] lg:leading-[1.65]">
                {description}
              </p>

              {/* Author & CTA Row */}
              <div className="mt-[1.375rem] pt-[1.125rem] lg:mt-8 lg:pt-6 flex flex-col gap-4 border-t border-sky-soft/60 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3 lg:gap-3.5">
                  {author.avatar ? (
                    <Image
                      src={author.avatar}
                      alt={author.name}
                      width={48}
                      height={48}
                      className="h-11 w-11 lg:h-12 lg:w-12 rounded-full object-cover object-[50%_20%] lg:shadow-[0_0_0_3px_#fff,0_0_0_4px_#E4E4E7]"
                    />
                  ) : (
                    <div className="flex h-11 w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-brand font-mono text-sm font-semibold text-white">
                      {author.initials || "PF"}
                    </div>
                  )}
                  <div>
                    <p className="font-sans text-[0.9375rem] font-semibold text-ink">{author.name}</p>
                    <p className="font-sans text-[0.8125rem] text-muted">
                      {author.role} · <span className="font-mono">{readTime}</span>
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-full sm:w-auto h-[3.25rem] lg:h-11 items-center justify-center gap-2.5 rounded-[0.875rem] lg:rounded-xl bg-brand px-6 lg:px-5 font-sans text-base lg:text-sm font-semibold text-white shadow-[0_14px_28px_-14px_rgba(179,18,30,0.75)] lg:shadow-[0_6px_18px_rgba(139,0,13,0.22)] transition-transform group-hover:-translate-y-0.5 group-hover:bg-brand-hover">
                  <span>Read article</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
