import type { Metadata } from "next";

import { BlogFeatured } from "@/components/sections/blog/BlogFeatured";
import { BlogGrid } from "@/components/sections/blog/BlogGrid";
import { BlogGuideBand } from "@/components/sections/blog/BlogGuideBand";
import { BlogHero } from "@/components/sections/blog/BlogHero";
import { BlogNewsletter } from "@/components/sections/blog/BlogNewsletter";
import { blogContent } from "@/data/blog";
import { gridArticles, gridCategories } from "@/lib/blog";

export const metadata: Metadata = {
  // Search engines treat this address as the real one, whatever host served the page
  alternates: { canonical: "/blog" },
  title: blogContent.metadata.title,
  description: blogContent.metadata.description,
};

/**
 * Blog Directory Page (/blog).
 * Sourced directly from Blog.dc.html:
 * 1. Blog hero and featured article.
 * 2. Featured article banner, with the bar chart from that article's own hero.
 * 3. Latest articles filterable grid (Category tabs, real-time search, responsive 3-column cards).
 * 4. "Designing the modern AI finance stack" guide callout band with angled book cover.
 * 5. Monthly CFO brief newsletter subscription banner.
 */
export default function BlogPage() {
  return (
    <>
      <BlogHero hero={blogContent.hero} />
      <BlogFeatured featured={blogContent.featured} />

      <BlogGrid categories={gridCategories} articles={gridArticles} />
      <BlogGuideBand guideBand={blogContent.guideBand} />
      <BlogNewsletter newsletter={blogContent.newsletter} />
    </>
  );
}
