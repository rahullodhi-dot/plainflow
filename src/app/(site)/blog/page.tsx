import Link from "next/link";
import type { Metadata } from "next";

import { BlogFeatured } from "@/components/sections/blog/BlogFeatured";
import { BlogGrid } from "@/components/sections/blog/BlogGrid";
import { BlogGuideBand } from "@/components/sections/blog/BlogGuideBand";
import { BlogHero } from "@/components/sections/blog/BlogHero";
import { BlogNewsletter } from "@/components/sections/blog/BlogNewsletter";
import { blogContent } from "@/data/blog";
import { gridArticles, gridCategories, publishedArticles, topicCount } from "@/lib/blog";

export const metadata: Metadata = {
  title: blogContent.metadata.title,
  description: blogContent.metadata.description,
};

/**
 * Blog Directory Page (/blog).
 * Sourced directly from Blog.dc.html:
 * 1. Blog Hero with live update status and "Most read this month" aside card.
 * 2. Featured article banner, with the bar chart from that article's own hero.
 * 3. Latest articles filterable grid (Category tabs, real-time search, responsive 3-column cards).
 * 4. "Designing the modern AI finance stack" guide callout band with angled book cover.
 * 5. Monthly CFO brief newsletter subscription banner.
 */
export default function BlogPage() {
  // "Start here" lists the first three articles in reading order
  const topArticles = publishedArticles.slice(0, 3);

  return (
    <>
      <BlogHero
        hero={blogContent.hero}
        topArticles={topArticles}
        articlesCount={publishedArticles.length}
        topicsCount={topicCount}
      />
      <BlogFeatured featured={blogContent.featured} />

      {/* Mobile-only Most Read card below Featured Article (per BlogR.dc.html) */}
      <div className="bg-white pb-14 lg:hidden">
        <div className="mx-auto max-w-[60rem] px-5 sm:px-10">
          <aside
            aria-label={blogContent.hero.mostReadTitle}
            className="rounded-[1.25rem] bg-white p-[1.25rem_1.25rem_0.25rem] sm:p-[1.5rem_1.75rem_0.375rem] shadow-[0_0_0_1px_#E4E4E7,0_1.125rem_2.5rem_-2rem_rgba(10,10,11,0.4)]"
          >
            <p className="mb-1 font-mono text-xs font-medium tracking-[0.08em] uppercase text-muted">
              {blogContent.hero.mostReadTitle}
            </p>
            <div>
              {topArticles.map((article, idx) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group grid grid-cols-[2.375rem_minmax(0,1fr)] gap-x-3 gap-y-1 border-t border-sky-soft/60 py-4 first:border-t-0"
                >
                  <span className="row-span-2 font-mono text-xl font-medium leading-[1.25] text-brand group-hover:text-brand-hover">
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
        </div>
      </div>

      <BlogGrid categories={gridCategories} articles={gridArticles} />
      <BlogGuideBand guideBand={blogContent.guideBand} />
      <BlogNewsletter newsletter={blogContent.newsletter} />
    </>
  );
}
