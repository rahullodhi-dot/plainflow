import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import type { BlogFeaturedArticle } from "@/types";

interface BlogFeaturedProps {
  featured: BlogFeaturedArticle;
}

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
    plannedMultiple,
    actualMultiple,
    tagline,
  } = featured;

  return (
    <section className="bg-white pb-20 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <Link
            href={`/blog/${slug}`}
            className="group grid grid-cols-1 items-center gap-10 rounded-[1.75rem] border border-sky-soft/60 p-6 sm:p-8 lg:grid-cols-[42.5rem_minmax(0,1fr)] lg:gap-16 lg:p-10 transition-all hover:border-brand/30 hover:shadow-[0_2rem_3.5rem_-1.5rem_rgba(10,10,14,0.12)]"
          >
            {/* Left Column: Visual Data Graphic Card */}
            <div
              aria-hidden="true"
              className="relative h-[22rem] sm:h-[27.5rem] overflow-hidden rounded-[1.5rem] p-7 sm:p-12 text-white bg-[radial-gradient(70%_90%_at_100%_0%,rgba(139,0,13,0.65),transparent_70%),radial-gradient(50%_70%_at_0%_100%,rgba(78,159,216,0.2),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] shadow-[0_3.125rem_5.625rem_-2.875rem_rgba(10,10,14,0.8),inset_0_0_0_1px_rgba(255,255,255,0.1)] transition-transform duration-500 ease-out-expo group-hover:scale-[1.01]"
            >
              {/* Subtle top edge highlight */}
              <div className="absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

              {/* Card Eyebrow */}
              <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.08em] uppercase text-white/85">
                <span className="h-0.5 w-7 bg-brand-bright" />
                <span>Open vs. closed AI</span>
              </p>

              {/* Data Comparison Bars */}
              <div className="mt-8 sm:mt-10 max-w-[28rem] space-y-3 font-mono text-xs sm:text-sm text-white/70">
                <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_2.75rem] items-center gap-3">
                  <span>Planned</span>
                  <div className="h-5.5 rounded-md bg-white/[0.07] p-0.5">
                    <span className="block h-full w-[40.4%] rounded-[0.25rem] bg-sky-soft" />
                  </div>
                  <span className="text-right text-sky-soft">{plannedMultiple}</span>
                </div>

                <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_2.75rem] items-center gap-3">
                  <span>Actual</span>
                  <div className="h-5.5 rounded-md bg-brand-bright" />
                  <span className="text-right font-semibold text-white">{actualMultiple}</span>
                </div>
              </div>

              {/* Big Dramatic Tagline */}
              <div className="absolute inset-x-7 bottom-7 sm:inset-x-12 sm:bottom-12 flex flex-col justify-end">
                <p className="font-display text-4xl font-semibold tracking-tight text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.04]">
                  {tagline.lead}
                  <br />
                  <span className="text-brand-bright">{tagline.highlight}</span>
                </p>
              </div>

              {/* Reading time pill in bottom right */}
              <span className="absolute right-7 bottom-7 sm:right-12 sm:bottom-12 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-mono text-xs font-medium text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
                <span>{readTime}</span>
              </span>
            </div>

            {/* Right Column: Editorial Copy */}
            <div className="flex flex-col justify-center">
              {/* Category & Date Metadata */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 font-mono text-xs font-medium tracking-[0.08em] uppercase text-brand">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {badge}
                </span>
                <span className="font-sans text-sm font-semibold text-ink">{category}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#A1A1AA]" />
                <time className="font-mono text-xs text-muted">{date}</time>
              </div>

              {/* Main Headline */}
              <h2 className="mt-5 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-ink sm:text-3xl lg:text-[2.375rem] transition-colors group-hover:text-brand">
                {title}
              </h2>

              {/* Summary Lead */}
              <p className="mt-4 font-sans text-base leading-relaxed text-body sm:text-[1.0625rem]">
                {description}
              </p>

              {/* Author & CTA Row */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-sky-soft/60 pt-6">
                <div className="flex items-center gap-3.5">
                  {author.avatar ? (
                    <Image
                      src={author.avatar}
                      alt={author.name}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover object-[50%_20%] shadow-[0_0_0_2px_#fff,0_0_0_3px_#E4E4E7]"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand font-mono text-sm font-semibold text-white">
                      {author.initials || "PF"}
                    </div>
                  )}
                  <div>
                    <p className="font-sans text-sm font-semibold text-ink">{author.name}</p>
                    <p className="font-sans text-xs text-muted">
                      {author.role} · <span className="font-mono">{readTime}</span>
                    </p>
                  </div>
                </div>

                <span className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 font-sans text-xs font-semibold text-white shadow-sm transition-transform group-hover:-translate-y-0.5 group-hover:bg-brand-hover">
                  <span>Read article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
