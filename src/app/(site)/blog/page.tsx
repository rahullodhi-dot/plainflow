import type { Metadata } from "next";

import { BlogFeatured } from "@/components/sections/blog/BlogFeatured";
import { BlogGrid } from "@/components/sections/blog/BlogGrid";
import { BlogGuideBand } from "@/components/sections/blog/BlogGuideBand";
import { BlogHero } from "@/components/sections/blog/BlogHero";
import { BlogNewsletter } from "@/components/sections/blog/BlogNewsletter";
import { blogContent } from "@/data/blog";

export const metadata: Metadata = {
  title: blogContent.metadata.title,
  description: blogContent.metadata.description,
};

/**
 * Blog Directory Page (/blog).
 * Sourced directly from Blog.dc.html:
 * 1. Blog Hero with live update status and "Most read this month" aside card.
 * 2. High-impact Featured Article banner with visual Planned vs. Spent comparative bar chart.
 * 3. Latest articles filterable grid (Category tabs, real-time search, responsive 3-column cards).
 * 4. "Designing the modern AI finance stack" guide callout band with angled book cover.
 * 5. Monthly CFO brief newsletter subscription banner.
 */
export default function BlogPage() {
  const topArticles = blogContent.articles.slice(0, 3);

  return (
    <>
      <BlogHero hero={blogContent.hero} topArticles={topArticles} />
      <BlogFeatured featured={blogContent.featured} />
      <BlogGrid categories={blogContent.categories} articles={blogContent.articles} />
      <BlogGuideBand guideBand={blogContent.guideBand} />
      <BlogNewsletter newsletter={blogContent.newsletter} />
    </>
  );
}
