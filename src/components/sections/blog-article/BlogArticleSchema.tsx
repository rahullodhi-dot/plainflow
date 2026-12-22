import { siteConfig } from "@/config/site";
import type { PublishedArticle } from "@/lib/blog";

/** Search engines need full URLs, the data files only store paths. */
function toAbsoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

/**
 * Invisible schema.org details for a blog article: Article, its Person author and the publisher.
 *
 * Written as microdata tags because the project rules do not allow inline script tags.
 * Must sit inside an element with itemScope and itemType="https://schema.org/Article".
 */
export function BlogArticleSchema({ article }: { article: PublishedArticle }) {
  const { slug, title, description, image, isoDate, updatedIsoDate, author } = article;
  // Team bylines have no personal bio, so they are described as an organization
  const isPerson = author.bio !== undefined;

  return (
    <>
      <meta itemProp="headline" content={title} />
      <meta itemProp="description" content={description} />
      <meta itemProp="datePublished" content={isoDate} />
      <meta itemProp="dateModified" content={updatedIsoDate ?? isoDate} />
      <link itemProp="image" href={toAbsoluteUrl(image)} />
      <link itemProp="mainEntityOfPage" href={toAbsoluteUrl(`/blog/${slug}`)} />

      <div
        hidden
        itemProp="author"
        itemScope
        itemType={isPerson ? "https://schema.org/Person" : "https://schema.org/Organization"}
      >
        <meta itemProp="name" content={author.name} />
        {isPerson && (
          <>
            <meta itemProp="jobTitle" content={author.role} />
            <meta itemProp="description" content={author.bio} />
            <link itemProp="image" href={toAbsoluteUrl(author.avatar)} />
            <link itemProp="url" href={toAbsoluteUrl(author.profileHref ?? "/about")} />
            {author.linkedInUrl && <link itemProp="sameAs" href={author.linkedInUrl} />}
            <div itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
              <meta itemProp="name" content={siteConfig.name} />
            </div>
          </>
        )}
      </div>

      <div hidden itemProp="publisher" itemScope itemType="https://schema.org/Organization">
        <meta itemProp="name" content={siteConfig.name} />
        <link itemProp="url" href={toAbsoluteUrl("/")} />
        <link itemProp="logo" href={toAbsoluteUrl(siteConfig.logo.src)} />
      </div>
    </>
  );
}
