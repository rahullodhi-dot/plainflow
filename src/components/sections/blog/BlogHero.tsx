import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageHero, PageHeroText } from "@/components/shared/PageHero";
import { cn } from "@/lib/utils";
import type { BlogFeaturedArticle, BlogPageContent } from "@/types";

interface BlogHeroProps {
  hero: BlogPageContent["hero"];
  featured: BlogFeaturedArticle;
}

/** Top of /blog: heading on the left, the featured article on the right. */
export function BlogHero({ hero, featured }: BlogHeroProps) {
  return (
    <PageHero
      eyebrow={hero.eyebrow}
      title={
        <>
          {hero.title.lead} <span className="text-brand">{hero.title.highlight}</span>
        </>
      }
      aside={<FeaturedArticle featured={featured} />}
    >
      <PageHeroText>{hero.description}</PageHeroText>
    </PageHero>
  );
}

/** Featured article: a small chart card with the same bars as the article, then its title. */
function FeaturedArticle({ featured }: { featured: BlogFeaturedArticle }) {
  const { slug, badge, readTime, title, detail } = featured;
  const chart = detail.hero;

  return (
    <Link href={`/blog/${slug}`} className="group block">
      <div
        aria-hidden="true"
        className="flex flex-col justify-between gap-8 rounded-3xl bg-[radial-gradient(70%_90%_at_100%_0%,rgba(139,0,13,0.55),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] p-6 text-white sm:p-9 lg:h-68"
      >
        <div className="grid grid-cols-[max-content_minmax(0,1fr)_max-content] items-center gap-3 font-mono text-xs text-white/70 lg:text-sm">
          {chart.bars.map((bar) => (
            <div key={bar.label} className="contents">
              <span>{bar.label}</span>
              <div className="h-4 rounded-md bg-white/[0.07]">
                <span
                  className={cn("block h-full rounded-md", bar.highlight ? "bg-brand-bright" : "bg-sky-soft")}
                  style={{ width: `${bar.percent}%` }}
                />
              </div>
              <span className={cn("text-right", bar.highlight ? "text-white" : "text-sky-soft")}>{bar.value}</span>
            </div>
          ))}
        </div>
        <p className="heading-section">
          {chart.lead}
          <br />
          <span className="text-brand-bright">{chart.highlight}</span>
        </p>
      </div>

      <p className="mt-5 font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
        {badge} · {readTime}
      </p>
      <h2 className="mt-2.5 font-display text-xl leading-[1.35] font-semibold text-ink transition-colors group-hover:text-brand">
        {title}
      </h2>
      <span className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-brand">
        Read article
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
