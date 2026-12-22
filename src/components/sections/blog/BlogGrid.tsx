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
    <section id="latest" className="bg-white pb-14 lg:pb-[6.5rem]">
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        {/* Section Header: Title & Search bar */}
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div>
              <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
                Latest articles
              </Eyebrow>
              <h2 className="mt-3.5 lg:mt-[1.125rem] font-display text-[1.875rem] font-semibold leading-[1.2] tracking-[-0.01em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] lg:tracking-[-0.015em]">
                Fresh from the team.
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-[21.25rem]">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <Search className="pointer-events-none absolute left-[1.125rem] lg:left-5 top-[1.0625rem] h-[1.125rem] w-[1.125rem] text-muted" />
              <input
                id="blog-search"
                type="search"
                placeholder="Search articles"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-[3.25rem] w-full rounded-full border-0 bg-white pl-12 pr-5 font-sans text-base lg:text-[0.9375rem] text-ink shadow-[inset_0_0_0_1px_#D4D4D8] lg:shadow-[inset_0_0_0_1px_#DCDCE0] placeholder:text-[#8E8E96] focus:outline-none focus:shadow-[inset_0_0_0_1.5px_#8B000D,0_0_0_5px_rgba(139,0,13,0.10)]"
              />
            </div>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal delay={80}>
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="mt-4 -mx-5 px-5 pb-1 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-[1.125rem] sm:px-0 sm:pb-0 sm:flex-wrap lg:mt-8 lg:gap-2.5"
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
                  className={`flex-none inline-flex h-[2.625rem] lg:h-10 items-center gap-2 rounded-full px-4 font-sans text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-ink text-white"
                      : "bg-[#F3F3F5] text-ink hover:shadow-[inset_0_0_0_1px_#0A0A0B]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-xs font-medium ${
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
          <div className="mt-[1.375rem] lg:mt-9 grid grid-cols-1 gap-[1.125rem] sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {visibleArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={(idx % 3) * 60}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.375rem] bg-white shadow-[0_0_0_1px_#E4E4E7,0_1.125rem_2.5rem_-1.875rem_rgba(10,10,11,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_0_1px_rgba(139,0,13,0.35),0_2.125rem_3.75rem_-1.875rem_rgba(10,10,11,0.45)]"
                >
                  {/* Card Cover Image */}
                  <div className="relative h-52 w-full overflow-hidden bg-ink">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.38)_0%,rgba(10,10,11,0)_40%),linear-gradient(160deg,rgba(139,0,13,0)_45%,rgba(139,0,13,0.30)_100%)]"
                    />
                    {/* Category Tag Overlay */}
                    <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/40 px-3 py-1 font-mono text-xs font-medium text-white backdrop-blur-md">
                      {article.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-[1.125rem_1.25rem_1.25rem] lg:p-[1.5rem_1.625rem_1.5rem]">
                    {/* Meta: Date & Reading time */}
                    <p className="flex items-center gap-2.5 font-mono text-xs font-medium text-muted">
                      <span>{article.date}</span>
                      <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-[#A1A1AA]" />
                      <span>{article.readTime}</span>
                    </p>

                    {/* Headline */}
                    <h3 className="mt-2 lg:mt-3 font-display text-[1.25rem] lg:text-[1.3125rem] font-semibold leading-[1.3] tracking-[-0.01em] text-ink transition-colors group-hover:text-brand">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="mt-2 lg:mt-2.5 mb-[1.125rem] lg:mb-[1.375rem] font-sans text-[0.9375rem] leading-[1.6] text-[#4A4A52]">
                      {article.description}
                    </p>

                    {/* Footer: Author & Arrow button */}
                    <div className="mt-auto flex items-center justify-between border-t border-sky-soft/60 pt-3.5 lg:pt-[1.125rem]">
                      <div className="flex items-center gap-3 min-w-0">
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
                          <p className="truncate font-sans text-sm font-semibold text-ink">
                            {article.author.name}
                          </p>
                          <p className="truncate font-sans text-[0.8125rem] text-muted">
                            {article.author.role}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="hidden lg:flex h-[2.375rem] w-[2.375rem] shrink-0 items-center justify-center rounded-full text-ink shadow-[inset_0_0_0_1px_#DCDCE0] transition-all group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white group-hover:shadow-none"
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
          <div className="mt-[1.375rem] lg:mt-9 rounded-[1.25rem] lg:rounded-[1.375rem] bg-[#F7F7F8] p-10 lg:p-14 text-center">
            <p className="font-display text-lg font-semibold text-ink">
              No articles match that search.
            </p>
            <p className="mt-2 font-sans text-[0.9375rem] text-muted">
              Try another word, or browse all topics.
            </p>
          </div>
        )}

        {/* Pagination / Load more */}
        <div className="mt-7 lg:mt-11 flex flex-col items-center gap-3 lg:gap-3.5 text-center">
          <p className="font-mono text-[0.8125rem] text-muted">
            Showing {visibleArticles.length} of {filteredArticles.length}
          </p>

          {canLoadMore && (
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="inline-flex h-[3.25rem] items-center justify-center gap-2.5 rounded-full bg-white px-[1.625rem] lg:px-7 font-sans text-[0.9375rem] font-semibold text-ink shadow-[inset_0_0_0_1.5px_#D4D4D8] transition-all hover:-translate-y-0.5 hover:shadow-[inset_0_0_0_1.5px_#0A0A0B]"
            >
              <span>Load more articles</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
