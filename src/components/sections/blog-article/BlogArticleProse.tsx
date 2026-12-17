import { ChevronDown } from "lucide-react";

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
}: BlogArticleProseProps) {
  const { shortAnswer, leadParagraphs, sections, faqs, sources, sourcesCheckedDate, tags } =
    article.detail;

  return (
    <article className="min-w-0 text-ink">
      {/* Short answer */}
      <div className="rounded-[1.375rem] border border-sky-soft/80 bg-panel p-6 shadow-sm sm:p-8">
        <p className="font-mono text-xs font-semibold tracking-[0.08em] text-sky-deep uppercase">
          The short answer
        </p>
        <p className="mt-3 font-sans text-base leading-relaxed text-body sm:text-[1.0625rem]">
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
        <div className="mt-6 divide-y divide-sky-soft/40 rounded-[1.25rem] border border-sky-soft/60 bg-white">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group p-5 sm:p-6"
              open={index === 0 ? true : undefined}
              itemProp="mainEntity"
              itemScope
              itemType="https://schema.org/Question"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-ink group-hover:text-brand">
                <span itemProp="name">{faq.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <div itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer">
                <p itemProp="text" className="mt-3 font-sans text-sm leading-relaxed text-body">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Sources */}
      <div className="mt-14 rounded-[1.25rem] border border-sky-soft/60 bg-panel p-6 text-xs text-muted">
        <p className="font-mono font-semibold text-ink uppercase">Sources</p>
        <ol className="mt-3 list-inside list-decimal space-y-2 font-sans">
          {sources.map(({ source, date, href }) => (
            <li key={source}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-body underline decoration-sky-soft underline-offset-2 hover:text-brand"
                >
                  {source}
                </a>
              ) : (
                <span className="font-medium text-body">{source}</span>
              )}
              {date && <span className="font-mono"> — {date}</span>}
            </li>
          ))}
        </ol>
        <p className="mt-4 font-mono text-[0.6875rem]">
          {sourcesCheckedDate && `Figures checked against these sources on ${sourcesCheckedDate}. `}
          We update this article when new data is published.
        </p>
      </div>

      {/* Topics */}
      <ul className="mt-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-sky-soft/80 bg-white px-3.5 py-1 font-mono text-xs text-body"
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* About Plainflow */}
      <div className="mt-12 rounded-[1.375rem] border border-sky-soft/60 bg-panel p-6 sm:p-8">
        <p className="font-display text-lg font-semibold text-ink">{aboutCompany.title}</p>
        <p className="mt-3 font-sans text-sm leading-relaxed text-body">{aboutCompany.text}</p>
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
      className="scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
    >
      <span className="mr-3 font-mono text-brand">{formatSectionNumber(index)}</span>
      {title}
    </h2>
  );
}
