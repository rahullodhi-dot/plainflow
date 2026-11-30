import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogArticleHeader } from "@/components/sections/blog-article/BlogArticleHeader";
import { BlogArticleHeroBand } from "@/components/sections/blog-article/BlogArticleHeroBand";
import { BlogArticleProse } from "@/components/sections/blog-article/BlogArticleProse";
import { BlogArticleRelated } from "@/components/sections/blog-article/BlogArticleRelated";
import { BlogArticleRightRail } from "@/components/sections/blog-article/BlogArticleRightRail";
import { BlogArticleToc } from "@/components/sections/blog-article/BlogArticleToc";
import { BlogNewsletter } from "@/components/sections/blog/BlogNewsletter";
import { blogContent, openVsClosedAiDetail } from "@/data/blog";
import type { BlogArticleItem, BlogArticleDetail } from "@/types";

interface BlogArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Tells Next.js 16 Partial Prerendering to allow direct route resolution without warning
export const instant = false;

export function generateStaticParams() {
  const slugs = [blogContent.featured.slug, ...blogContent.articles.map((a) => a.slug)];
  return slugs.map((slug) => ({ slug }));
}

function findArticle(slug: string): (BlogArticleItem & { detail?: BlogArticleDetail }) | null {
  if (slug === blogContent.featured.slug) {
    return {
      slug: blogContent.featured.slug,
      title: blogContent.featured.title,
      description: blogContent.featured.description,
      category: blogContent.featured.category,
      date: blogContent.featured.date,
      isoDate: blogContent.featured.isoDate,
      readTime: blogContent.featured.readTime,
      image: "/images/blog/ai-in-finance.webp",
      author: blogContent.featured.author,
      detail: blogContent.featured.detail || openVsClosedAiDetail,
    };
  }

  const found = blogContent.articles.find((a) => a.slug === slug);
  if (!found) return null;

  return {
    ...found,
    detail: found.detail || openVsClosedAiDetail,
  };
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    return {
      title: "Article Not Found | Plainflow Blog",
    };
  }

  return {
    title: `${article.title} — Plainflow Blog`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      images: [article.image],
    },
  };
}

/**
 * Individual Blog Article Template (/blog/[slug]).
 * Sourced directly from BlogArticle.dc.html:
 * 1. Fixed reading progress bar and editorial header with author metadata and link copy.
 * 2. Visual Planned vs. Spent comparative Hero Band.
 * 3. 3-column reading canvas (200px TOC, 680px prose, 280px Takeaways & CTA rail).
 * 4. Rich editorial content with charts, stat callouts, task grid, checklists, and FAQs.
 * 5. Related articles 3-column showcase.
 * 6. Monthly CFO brief newsletter subscription footer.
 */
export default async function BlogArticleDetailPage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    notFound();
  }

  const detail = article.detail || openVsClosedAiDetail;

  const tocItems = [
    { id: "s1", num: "01", label: "The wrong argument" },
    { id: "s2", num: "02", label: "Open models do the work" },
    { id: "s3", num: "03", label: "Money defaults to closed" },
    { id: "s4", num: "04", label: "Ask what each task needs" },
    { id: "s5", num: "05", label: "Private isn't free" },
    { id: "s6", num: "06", label: "Build for the six-week model" },
    { id: "s7", num: "07", label: "Common questions" },
  ];

  // Select 3 related articles (excluding the current one)
  const relatedArticles = blogContent.articles
    .filter((a) => a.slug !== slug)
    .slice(0, 3);

  return (
    <>
      {/* 1. Article Header */}
      <BlogArticleHeader
        category={article.category}
        title={article.title}
        subtitle={article.description}
        date={article.date}
        readTime={article.readTime}
        author={article.author}
      />

      {/* 2. Visual Hero Band (Planned vs. Spent comparative chart) */}
      <BlogArticleHeroBand
        leadTagline="Planned 1.9x."
        highlightTagline="Spent 4.7x."
        plannedMultiple="1.9x"
        actualMultiple="4.7x"
        sourceText="Average enterprise AI spend growth, 2026 · Menlo Ventures, 3 Nov 2026"
      />

      {/* 3. Main 3-Column Reading Layout: 200px TOC | 680px Article Prose | 280px Right Rail */}
      <div className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[12.5rem_minmax(0,42.5rem)] xl:grid-cols-[12.5rem_minmax(0,42.5rem)_17.5rem] lg:gap-12 xl:gap-15 items-start justify-center">
            {/* Left Column: Sticky Table of Contents (200px) */}
            <BlogArticleToc items={tocItems} />

            {/* Center Column: Article Prose (680px) */}
            <BlogArticleProse detail={detail} />

            {/* Right Column: Sticky Key Takeaways & CTA Card (280px) */}
            <BlogArticleRightRail keyTakeaways={detail.keyTakeaways} />
          </div>
        </div>
      </div>

      {/* 4. Related Articles */}
      <BlogArticleRelated relatedArticles={relatedArticles} />

      {/* 5. Newsletter Signup Banner */}
      <BlogNewsletter newsletter={blogContent.newsletter} />
    </>
  );
}
