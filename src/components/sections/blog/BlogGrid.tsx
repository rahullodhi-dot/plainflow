import Image from "next/image";
import Link from "next/link";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogArticleItem } from "@/types";

/** The published articles on /blog, after the featured one: photo, topic, reading time and title. */
export function BlogGrid({ articles }: { articles: BlogArticleItem[] }) {
  return (
    <section id="latest" aria-labelledby="latest-title" className="bg-white py-14 lg:py-24">
      <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <Reveal>
          <Eyebrow dashes="start" dashClassName="bg-sky">
            Latest articles
          </Eyebrow>
          <h2
            id="latest-title"
            className="heading-section mt-3.5 text-ink lg:mt-4.5"
          >
            Fresh from the team.
          </h2>
        </Reveal>

        <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {articles.map((article, index) => (
            <li key={article.slug}>
              <Reveal delay={index * 60}>
                <Link href={`/blog/${article.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-mist">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 19rem, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-sm text-muted">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-lg leading-[1.35] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-brand">
                    {article.title}
                  </h3>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
