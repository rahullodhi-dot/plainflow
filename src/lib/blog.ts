import { blogContent } from "@/data/blog";
import type { BlogArticleDetail, BlogArticleItem, VideoArticleLink } from "@/types";

/** An article that has its body written, so it can be shown on the site. */
export type PublishedArticle = BlogArticleItem & { detail: BlogArticleDetail };

function isPublished(article: BlogArticleItem): article is PublishedArticle {
  return article.detail !== undefined;
}

/** Articles for the blog grid, without the featured one. Unwritten articles are left out. */
export const gridArticles: PublishedArticle[] = blogContent.articles.filter(isPublished);

/** Every article with its own page, in reading order. The featured one comes first. */
export const publishedArticles: PublishedArticle[] = [blogContent.featured, ...gridArticles];

/** Filter tabs for the grid. Topics with no published article are left out. */
export const gridCategories: string[] = blogContent.categories.filter(
  (category) => category === "All" || gridArticles.some((article) => article.category === category),
);

/** Number of different topics across all published articles. */
export const topicCount = new Set(publishedArticles.map((article) => article.category)).size;

export function findArticle(slug: string): PublishedArticle | undefined {
  return publishedArticles.find((article) => article.slug === slug);
}

/** Articles that have a related video, looked up by the video id. */
export const articleLinksByVideoId: Record<string, VideoArticleLink> = Object.fromEntries(
  publishedArticles.flatMap(({ slug, title, detail }) =>
    detail.relatedVideoId ? [[detail.relatedVideoId, { href: `/blog/${slug}`, title }]] : [],
  ),
);

/** Section number shown in headings and the contents list: 01, 02, ... */
export function formatSectionNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}
