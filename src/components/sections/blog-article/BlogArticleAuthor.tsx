import Image from "next/image";
import Link from "next/link";

import { FounderNameText } from "@/components/shared/FounderNameText";
import type { PublishedArticle } from "@/lib/blog";

/**
 * "Written by" box at the end of a blog article. The bio comes from blogAuthors in
 * src/data/blog.ts, so it is the same on every article by that author.
 */
export function BlogArticleAuthor({ article }: { article: PublishedArticle }) {
  const { author, date, updatedDate } = article;
  if (!author.bio) return null;

  return (
    <div className="mt-6 flex flex-col gap-6 rounded-[1.375rem] border border-sky-soft/60 bg-white p-6 shadow-sm sm:flex-row sm:items-start sm:p-8">
      <Image
        src={author.avatar}
        alt={author.name}
        width={72}
        height={72}
        className="size-18 shrink-0 rounded-full object-cover object-[50%_20%] shadow-[0_0_0_0.125rem_#fff,0_0_0_0.25rem_var(--color-line)]"
      />
      <div>
        <p className="font-mono text-xs font-semibold text-muted uppercase">Written by</p>
        <p className="mt-1 font-display text-lg font-semibold text-ink">
          {author.profileHref ? (
            <Link href={author.profileHref} className="transition-colors hover:text-brand">
              {author.name}
            </Link>
          ) : (
            author.name
          )}
        </p>
        <p className="font-sans text-xs text-muted">{author.role}</p>
        <p className="mt-3 font-sans text-sm leading-relaxed text-body">
          <FounderNameText text={author.bio} />
        </p>
        {author.linkedInUrl && (
          <a
            href={author.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-sans text-sm font-semibold text-brand hover:text-brand-hover"
          >
            LinkedIn
          </a>
        )}
        <p className="mt-4 font-mono text-xs text-muted">
          Published {date} · Updated {updatedDate ?? date}
        </p>
      </div>
    </div>
  );
}
