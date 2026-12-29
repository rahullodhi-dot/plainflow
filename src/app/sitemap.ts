import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { caseStudiesContent } from "@/data/caseStudies";
import { founderPageHref } from "@/data/founder";
import { publishedArticles } from "@/lib/blog";

/** Pages with a fixed address. /solutions and /book-a-demo are left out: one copies a page, the other redirects. */
const staticPaths = [
  "/",
  "/product-and-solutions",
  "/case-studies",
  "/cfo-guides",
  "/videos",
  "/faq",
  "/blog",
  "/about",
  founderPageHref,
];

/**
 * /sitemap.xml, the list of pages for search engines.
 * Case studies and blog articles come from their data files, so a new story or article
 * appears here on its own. Every address uses the production domain.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const toUrl = (path: string) => new URL(path, siteConfig.url).toString();

  return [
    ...staticPaths.map((path) => ({ url: toUrl(path) })),
    ...caseStudiesContent.studies.map((study) => ({ url: toUrl(`/case-studies/${study.slug}`) })),
    ...publishedArticles.map((article) => ({
      url: toUrl(`/blog/${article.slug}`),
      lastModified: article.isoDate,
    })),
  ];
}
