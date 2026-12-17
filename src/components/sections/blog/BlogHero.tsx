import Link from "next/link";
import { TrendingUp } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogArticleItem, BlogPageContent } from "@/types";

interface BlogHeroProps {
  hero: BlogPageContent["hero"];
  topArticles: BlogArticleItem[];
  articlesCount: number;
  topicsCount: number;
}

export function BlogHero({ hero, topArticles, articlesCount, topicsCount }: BlogHeroProps) {
  const { eyebrow, title, description, badge, mostReadTitle } = hero;

  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-9 lg:pt-20 lg:pb-[4.5rem]">
      {/* Ambient dotted background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(78,159,216,0.34)_1px,transparent_1.2px)] [background-size:1.375rem_1.375rem] lg:[background-size:1.625rem_1.625rem] [mask-image:radial-gradient(60%_70%_at_0%_0%,#000,transparent)] lg:[mask-image:radial-gradient(55%_80%_at_0%_0%,#000,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[minmax(0,1fr)_26.25rem] lg:gap-24">
          {/* Left Column: Title & Intro */}
          <Reveal immediate>
            <div>
              <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
                {eyebrow}
              </Eyebrow>

              <h1 className="mt-[0.875rem] lg:mt-[1.375rem] font-display text-[2.25rem] font-semibold leading-[1.18] tracking-[-0.015em] text-ink sm:text-[3.25rem] lg:text-[4rem] lg:leading-[1.12] lg:tracking-[-0.02em]">
                {title.lead}{" "}
                <span className="text-brand">{title.highlight}</span>
              </h1>

              <p className="mt-[0.875rem] lg:mt-6 max-w-[35rem] lg:max-w-[38.75rem] font-sans text-base leading-[1.6] text-body sm:text-[1.0625rem] lg:text-lg">
                {description}
              </p>

              {/* Status / Count Badges */}
              <div className="mt-5 lg:mt-[1.875rem] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="relative flex h-2 w-2 rounded-full bg-brand shadow-[0_0_0_4px_rgba(139,0,13,0.12)]"
                  />
                  <span>{badge}</span>
                </span>
                <span aria-hidden="true" className="hidden lg:inline-block h-4 w-px bg-[#DCDCE0]" />
                <span>
                  <strong className="font-mono font-medium text-ink">{articlesCount}</strong> articles
                  {" · "}
                  <strong className="font-mono font-medium text-ink">{topicsCount}</strong> topics
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Most read this month aside card (desktop only, hidden on mobile per BlogR.dc.html) */}
          <Reveal immediate delay={120} className="hidden lg:block">
            <aside
              aria-label={mostReadTitle}
              className="rounded-[1.375rem] bg-white p-[1.625rem_1.75rem_0.625rem] shadow-[0_0_0_1px_#E4E4E7,0_1.5rem_3.125rem_-2.25rem_rgba(10,10,11,0.4)]"
            >
              <div className="mb-1.5 flex items-center justify-between">
                <p className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-muted">
                  {mostReadTitle}
                </p>
                <TrendingUp className="h-4 w-4 text-brand" />
              </div>

              <div>
                {topArticles.map((article, idx) => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.slug}`}
                    className="group grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3.5 gap-y-1 border-t border-sky-soft/60 py-[1.125rem] first:border-t-0 transition-colors"
                  >
                    <span className="row-span-2 font-mono text-[1.375rem] font-medium leading-[1.2] tracking-[-0.03em] text-brand group-hover:text-brand-hover">
                      0{idx + 1}
                    </span>
                    <h2 className="font-display text-[1.0625rem] font-semibold leading-[1.35] text-ink transition-colors group-hover:text-brand">
                      {article.title}
                    </h2>
                    <p className="font-sans text-[0.8125rem] text-muted">
                      {article.category} · {article.readTime}
                    </p>
                  </Link>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
