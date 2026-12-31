import { siteConfig } from "@/config/site";
import type { CaseStudyItem } from "@/types";

/** Search engines need full URLs, the data files only store paths. */
function toAbsoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

/**
 * Invisible schema.org details for a case study, written as microdata tags like the blog's.
 * Must sit inside an element with itemScope and itemType="https://schema.org/Article".
 */
export function CaseStudySchema({ study }: { study: CaseStudyItem }) {
  return (
    <>
      <meta itemProp="headline" content={study.heading} />
      <meta itemProp="description" content={study.lead} />
      <meta itemProp="articleSection" content={study.industry} />
      <link itemProp="image" href={toAbsoluteUrl(study.image)} />
      <link itemProp="mainEntityOfPage" href={toAbsoluteUrl(`/case-studies/${study.slug}`)} />

      {(["author", "publisher"] as const).map((role) => (
        <div key={role} hidden itemProp={role} itemScope itemType="https://schema.org/Organization">
          <meta itemProp="name" content={siteConfig.name} />
          <link itemProp="url" href={toAbsoluteUrl("/")} />
          <link itemProp="logo" href={toAbsoluteUrl(siteConfig.logo.src)} />
        </div>
      ))}
    </>
  );
}
