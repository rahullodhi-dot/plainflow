import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogArticleHeader } from "@/components/sections/blog-article/BlogArticleHeader";
import { BlogArticleHeroBand } from "@/components/sections/blog-article/BlogArticleHeroBand";
import { BlogArticleProse } from "@/components/sections/blog-article/BlogArticleProse";
import { BlogArticleRelated } from "@/components/sections/blog-article/BlogArticleRelated";
import { BlogArticleRightRail } from "@/components/sections/blog-article/BlogArticleRightRail";
import { BlogArticleSchema } from "@/components/sections/blog-article/BlogArticleSchema";
import { BlogArticleToc } from "@/components/sections/blog-article/BlogArticleToc";
import { BlogNewsletter } from "@/components/sections/blog/BlogNewsletter";
import { blogContent } from "@/data/blog";
import { videosPageContent } from "@/data/videos";
import { findArticle, formatSectionNumber, publishedArticles } from "@/lib/blog";

interface BlogArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Tells Next.js 16 Partial Prerendering to allow direct route resolution without warning
export const instant = false;

export function generateStaticParams() {
  return publishedArticles.map(({ slug }) => ({ slug }));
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
    alternates: { canonical: `/blog/${article.slug}` },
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
 * The same template serves every article. Everything that differs comes from the article's data.
 * 1. Reading progress bar and header with the author and the published and updated dates.
 * 2. Dark hero band with a small bar chart.
 * 3. Contents list, article body, then key takeaways and a Book a demo card.
 * 4. Related articles and the newsletter signup.
 * Article, Person and FAQPage structured data is written as microdata on the elements.
 */
export default async function BlogArticleDetailPage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    notFound();
  }

  const { detail } = article;

  const relatedVideo = videosPageContent.videos.find(({ id }) => id === detail.relatedVideoId);

  const tocItems = [
    ...detail.sections.map(({ id, tocLabel }) => ({ id, label: tocLabel })),
    { id: "faq", label: "Common questions" },
  ].map((item, index) => ({ ...item, num: formatSectionNumber(index) }));

  const relatedArticles = publishedArticles.filter((other) => other.slug !== slug).slice(0, 3);

  return (
    <>
      <div itemScope itemType="https://schema.org/Article">
        <BlogArticleSchema article={article} />

        <BlogArticleHeader
          category={article.category}
          title={article.title}
          subtitle={article.description}
          date={article.date}
          updatedDate={article.updatedDate}
          readTime={article.readTime}
          author={article.author}
          heroBannerImage={detail.heroBannerImage}
        />

        <BlogArticleHeroBand hero={detail.hero} />

        {/* Contents, article and takeaways side by side on wide screens */}
        <div className="bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
            <div className="grid grid-cols-1 items-start justify-center gap-12 lg:grid-cols-[12.5rem_minmax(0,42.5rem)] lg:gap-12 xl:grid-cols-[12.5rem_minmax(0,42.5rem)_17.5rem] xl:gap-15">
              <BlogArticleToc items={tocItems} />
              <BlogArticleProse
                article={article}
                aboutCompany={blogContent.aboutCompany}
                video={relatedVideo}
                videoCardLabel={blogContent.videoCardLabel}
                playerLabels={videosPageContent.player}
                relatedLabel={blogContent.relatedLabel}
                relatedProduct={blogContent.relatedProduct}
              />
              <BlogArticleRightRail keyTakeaways={detail.keyTakeaways} ctaTitle={detail.ctaTitle} />
            </div>
          </div>
        </div>
      </div>

      <BlogArticleRelated relatedArticles={relatedArticles} />

      <BlogNewsletter newsletter={blogContent.newsletter} />
    </>
  );
}
