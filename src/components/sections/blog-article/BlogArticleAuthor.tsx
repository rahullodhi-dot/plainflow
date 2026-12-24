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
    <>
      <div className="mt-5 flex flex-col gap-4.5 rounded-[1.125rem] border border-line bg-white p-6 sm:flex-row sm:items-start sm:px-8 sm:py-7">
        <Image
          src={author.avatar}
          alt={author.name}
          width={64}
          height={64}
          className="size-16 shrink-0 rounded-full object-cover object-center shadow-[0_0_0_0.0625rem_var(--color-line)]"
        />
        <div className="min-w-0">
          <p className="font-mono text-xs tracking-[0.08em] text-muted uppercase">Written by</p>
          <p className="mt-1.5 font-sans text-[1.0625rem] font-semibold text-ink">
            {author.profileHref ? (
              <Link href={author.profileHref} className="transition-colors hover:text-brand">
                {author.name}
              </Link>
            ) : (
              author.name
            )}
          </p>
          <p className="mt-0.5 font-sans text-sm text-muted">{author.role}</p>
          <p className="mt-3 font-sans text-base leading-[1.7] text-[#52525B]">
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
        </div>
      </div>

      <p className="mt-5 font-sans text-[0.8125rem] text-muted">
        Published {date} · Updated {updatedDate ?? date}
      </p>
    </>
  );
}
