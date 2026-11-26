"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Search } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogArticleItem } from "@/types";

interface BlogGridProps {
  categories: string[];
  articles: BlogArticleItem[];
}

export function BlogGrid({ categories, articles }: BlogGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  // Compute counts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: articles.length };
    categories.forEach((cat) => {
      if (cat !== "All") {
        counts[cat] = articles.filter((a) => a.category === cat).length;
      }
    });
    return counts;
  }, [categories, articles]);

  // Filter articles based on category and search query
  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return articles.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  // Show 6 initially, expand all if requested or if filtering
  const isFiltered = selectedCategory !== "All" || searchQuery.trim().length > 0;
  const visibleLimit = isExpanded || isFiltered ? filteredArticles.length : 6;
  const visibleArticles = filteredArticles.slice(0, visibleLimit);
  const canLoadMore = visibleArticles.length < filteredArticles.length;

  return (
    <section id="latest" className="bg-white pb-24 sm:pb-28 lg:pb-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        {/* Section Header: Title & Search bar */}
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
                Latest articles
              </Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl lg:text-5xl">
                Fresh from the team.
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id="blog-search"
                type="search"
                placeholder="Search articles"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-11 w-full rounded-full border border-[#DCDCE0] bg-white pl-11 pr-4 font-sans text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
              />
            </div>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal delay={80}>
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="mt-8 flex flex-wrap gap-2.5 border-b border-sky-soft/40 pb-6"
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-sans text-xs sm:text-sm font-semibold transition-all ${
                    isSelected
                      ? "bg-ink text-white shadow-sm"
                      : "bg-[#F3F3F4] text-ink hover:bg-[#EBEBEF]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-[0.6875rem] font-medium ${
                      isSelected ? "bg-white/20 text-white" : "bg-white text-muted"
                    }`}
                  >
                    {categoryCounts[cat] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Articles Grid */}
        {visibleArticles.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={(idx % 3) * 60}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.375rem] border border-sky-soft/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_1.5rem_3.125rem_-1.25rem_rgba(10,10,14,0.14)]"
                >
                  {/* Card Cover Image */}
                  <div className="relative h-52 w-full overflow-hidden bg-ink">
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
                    {/* Category Tag Overlay */}
                    <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/40 px-3 py-1 font-mono text-xs font-medium text-white backdrop-blur-md">
                      {article.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    {/* Meta: Date & Reading time */}
                    <p className="flex items-center gap-2.5 font-mono text-xs text-muted">
                      <span>{article.date}</span>
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#A1A1AA]" />
                      <span>{article.readTime}</span>
                    </p>

                    {/* Headline */}
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand sm:text-xl">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="mt-2.5 line-clamp-2 font-sans text-sm leading-relaxed text-body">
                      {article.description}
                    </p>

                    {/* Footer: Author & Arrow button */}
                    <div className="mt-auto flex items-center justify-between border-t border-sky-soft/40 pt-4.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {article.author.avatar ? (
                          <Image
                            src={article.author.avatar}
                            alt={article.author.name}
                            width={34}
                            height={34}
                            className="h-8.5 w-8.5 shrink-0 rounded-full object-cover object-[50%_20%]"
                          />
                        ) : (
                          <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full bg-brand font-mono text-xs font-semibold text-white">
                            {article.author.initials || "PF"}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate font-sans text-xs font-semibold text-ink">
                            {article.author.name}
                          </p>
                          <p className="truncate font-sans text-[0.6875rem] text-muted">
                            {article.author.role}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCDCE0] text-ink transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-white"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          /* Empty Search Results */
          <div className="mt-12 rounded-[1.375rem] bg-[#F7F7F8] p-12 text-center">
            <p className="font-display text-lg font-semibold text-ink">
              No articles match that search.
            </p>
            <p className="mt-2 font-sans text-sm text-muted">
              Try another search term, or select another topic.
            </p>
          </div>
        )}

        {/* Pagination / Load more */}
        <div className="mt-12 flex flex-col items-center gap-3.5 text-center">
          <p className="font-mono text-xs text-muted">
            Showing {visibleArticles.length} of {filteredArticles.length}
          </p>

          {canLoadMore && (
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-sky-soft bg-white px-6 font-sans text-xs font-semibold text-ink shadow-sm transition-all hover:border-brand hover:text-brand"
            >
              <span>Load more articles</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
