import { ChevronDown } from "lucide-react";
import Link from "next/link";

import { formatSectionNumber, type PublishedArticle } from "@/lib/blog";
import type { BlogPageContent, VideoLibraryItem, VideosPageContent } from "@/types";

import { BlogArticleAuthor } from "./BlogArticleAuthor";
import { BlogArticleBlocks } from "./BlogArticleBlocks";
import { BlogArticleVideo } from "./BlogArticleVideo";

interface BlogArticleProseProps {
  article: PublishedArticle;
  aboutCompany: BlogPageContent["aboutCompany"];
  /** Video on the same topic, if there is one. */
  video?: VideoLibraryItem;
  videoCardLabel: string;
  playerLabels: VideosPageContent["player"];
  relatedLabel: BlogPageContent["relatedLabel"];
  relatedProduct: BlogPageContent["relatedProduct"];
}

/**
 * Main column of a blog article: short answer, sections, common questions, sources,
 * then the About Plainflow and author boxes that are the same on every article.
 *
 * The questions carry schema.org FAQPage attributes so search engines and AI tools can read them.
 */
export function BlogArticleProse({
  article,
  aboutCompany,
  video,
  videoCardLabel,
  playerLabels,
  relatedLabel,
  relatedProduct,
}: BlogArticleProseProps) {
  const {
    shortAnswer,
    leadParagraphs,
    sections,
    faqs,
    sources,
    sourcesCheckedDate,
    tags,
    relatedCaseStudy,
  } = article.detail;

  return (
    <article className="min-w-0 text-ink">
      {/* Short answer */}
      <div className="rounded-[1.5rem] border border-[#BFD6EA] bg-mist p-6 sm:px-9 sm:py-8">
        <p className="font-mono text-xs font-medium tracking-[0.1em] text-sky-deep uppercase">
          The short answer
        </p>
        <p className="mt-3.5 font-sans text-base leading-[1.65] text-ink sm:text-[1.125rem]">
          {shortAnswer.question && (
            <strong className="font-semibold text-ink">{shortAnswer.question} </strong>
          )}
          {shortAnswer.answer}
        </p>
      </div>

      {video && (
        <BlogArticleVideo video={video} label={videoCardLabel} playerLabels={playerLabels} />
      )}

      {leadParagraphs && (
        <div className="mt-8 space-y-4 font-sans text-lg leading-relaxed text-body sm:text-xl">
          {leadParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}

      {sections.map((section, index) => (
        <section key={section.id} className="mt-12">
          <SectionHeading id={section.id} index={index} title={section.title} />
          <BlogArticleBlocks blocks={section.blocks} />
        </section>
      ))}

      {/* Common questions */}
      <section className="mt-14" itemScope itemType="https://schema.org/FAQPage">
        <SectionHeading id="faq" index={sections.length} title="Common questions" />
        <div className="mt-5 divide-y divide-line overflow-hidden rounded-[1.375rem] border border-[#D6E6F4] bg-white">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group px-5 py-5 sm:px-6.5 sm:py-5.5"
              open={index === 0 ? true : undefined}
              itemProp="mainEntity"
              itemScope
              itemType="https://schema.org/Question"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-ink group-hover:text-brand sm:text-lg">
                <span itemProp="name">{faq.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <div itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer">
                <p itemProp="text" className="mt-3.5 font-sans text-base leading-[1.7] text-body">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Sources */}
      <div className="mt-14 rounded-[1.375rem] border border-[#D6E6F4] bg-mist p-6 sm:px-8 sm:py-7">
        <p className="font-sans text-sm font-bold text-ink">Sources</p>
        <ol className="mt-2.5 list-inside list-decimal space-y-2 font-sans text-[0.9375rem] leading-[1.6] text-ink">
          {sources.map(({ source, date, href }) => (
            <li key={source}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-sky-soft underline-offset-2 hover:text-brand"
                >
                  {source}
                </a>
              ) : (
                <span>{source}</span>
              )}
              {date && <span> — {date}</span>}
            </li>
          ))}
        </ol>
        <p className="mt-4 font-sans text-sm text-muted">
          {sourcesCheckedDate && `Figures checked against these sources on ${sourcesCheckedDate}. `}
          We update this article when new data is published.
        </p>
      </div>

      {/* Customer story on the same subject, and the product page */}
      <p className="mt-8 text-base leading-[1.6] text-body">
        {relatedLabel}{" "}
        <Link href={relatedCaseStudy.href} className="font-semibold text-brand underline-offset-4 hover:underline">
          {relatedCaseStudy.label}
        </Link>{" "}
        ·{" "}
        <Link href={relatedProduct.href} className="font-semibold text-brand underline-offset-4 hover:underline">
          {relatedProduct.label}
        </Link>
      </p>

      {/* Topics */}
      <ul className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-[#F3F3F4] px-3.5 py-1.5 font-sans text-[0.8125rem] text-ink-soft"
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* About Plainflow */}
      <div className="mt-8 rounded-[1.125rem] border border-line bg-mist p-6 sm:px-8 sm:py-7">
        <p className="font-sans text-[1.0625rem] font-semibold text-ink">{aboutCompany.title}</p>
        <p className="mt-2.5 font-sans text-base leading-[1.7] text-body">{aboutCompany.text}</p>
      </div>

      <BlogArticleAuthor article={article} />
    </article>
  );
}

/** Numbered heading. The id is the target of the contents list. */
function SectionHeading({ id, index, title }: { id: string; index: number; title: string }) {
  return (
    <h2
      id={id}
      className="mt-14 scroll-mt-25 font-display text-2xl font-semibold leading-[1.25] tracking-[-0.015em] text-ink sm:text-[1.75rem]"
    >
      <span className="mr-2.5 text-brand">{formatSectionNumber(index)}</span>
      {title}
    </h2>
  );
}
