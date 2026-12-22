import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogArticleItem } from "@/types";

interface BlogArticleRelatedProps {
  relatedArticles: BlogArticleItem[];
}

export function BlogArticleRelated({ relatedArticles }: BlogArticleRelatedProps) {
  if (relatedArticles.length === 0) return null;

  return (
    <section className="bg-white py-20 sm:py-24 border-t border-sky-soft/40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="flex items-center justify-between">
            <div>
              <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
                Related articles
              </Eyebrow>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Keep reading.
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-brand hover:text-brand-hover"
            >
              <span>View all articles</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {relatedArticles.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 80}>
              <Link
                href={`/blog/${article.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.375rem] border border-sky-soft/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_1.5rem_3.125rem_-1.25rem_rgba(10,10,14,0.12)]"
              >
                <div className="relative h-48 w-full overflow-hidden bg-ink">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/40 px-3 py-1 font-mono text-xs font-medium text-white backdrop-blur-md">
                    {article.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 font-mono text-xs text-muted">
                    <span>{article.date}</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#A1A1AA]" />
                    <span>{article.readTime}</span>
                  </p>

                  <h3 className="mt-3 font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand sm:text-lg">
                    {article.title}
                  </h3>

                  <div className="mt-auto flex items-center justify-between border-t border-sky-soft/40 pt-4">
                    <span className="font-sans text-xs font-semibold text-brand">
                      Read article
                    </span>
                    <ArrowRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
