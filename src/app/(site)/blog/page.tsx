import type { Metadata } from "next";

import { BlogGrid } from "@/components/sections/blog/BlogGrid";
import { BlogGuideBand } from "@/components/sections/blog/BlogGuideBand";
import { BlogHero } from "@/components/sections/blog/BlogHero";
import { BlogNewsletter } from "@/components/sections/blog/BlogNewsletter";
import { blogContent } from "@/data/blog";
import { gridArticles } from "@/lib/blog";

export const metadata: Metadata = {
  // Search engines treat this address as the real one, whatever host served the page
  alternates: { canonical: "/blog" },
  title: blogContent.metadata.title,
  description: blogContent.metadata.description,
};

/**
 * Blog Directory Page (/blog).
 * Sourced directly from Blog.dc.html:
 * 1. Heading.
 * 2. Featured article, with the bar chart from that article's own page.
 * 3. The other published articles as small cards.
 * 4. Link to the free CFO guide.
 * 5. Monthly newsletter signup.
 */
export default function BlogPage() {
  return (
    <>
      <BlogHero hero={blogContent.hero} featured={blogContent.featured} />

      <BlogGrid articles={gridArticles} />
      <BlogGuideBand guideBand={blogContent.guideBand} />
      <BlogNewsletter newsletter={blogContent.newsletter} />
    </>
  );
}
