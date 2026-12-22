"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { FaqCategory, FaqItem, FaqPageContent } from "@/types";
import { FounderNameText } from "@/components/shared/FounderNameText";

interface FaqPageViewProps {
  content: FaqPageContent;
}

function filterCategory(category: FaqCategory, query: string) {
  if (!query) return category.items;

  return category.items.filter((item) =>
    `${item.question} ${item.answer}`.toLowerCase().includes(query),
  );
}

function getAllItems(categories: FaqCategory[]) {
  return categories.flatMap((category) => category.items);
}

function FaqQuestion({
  item,
  isOpen,
  onToggle,
  isLast,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  isLast: boolean;
}) {
  const answerId = `faq-answer-${item.id}`;

  return (
    <div className={`border-t border-sky-soft/70 ${isLast ? "border-b" : ""}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className="group grid w-full cursor-pointer grid-cols-[1.875rem_minmax(0,1fr)_2.125rem] items-center gap-3 py-4.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ink sm:grid-cols-[2.75rem_minmax(0,1fr)_2.5rem] sm:gap-4 sm:py-6"
      >
        <span className="font-mono text-[0.8125rem] font-medium text-sky-deep sm:text-sm">
          {item.number}
        </span>
        <span className="font-display text-[1.0625rem] leading-snug font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-brand sm:text-xl">
          {item.question}
        </span>
        <span
          aria-hidden="true"
          className={`relative ml-auto flex size-[2.125rem] items-center justify-center rounded-full transition-all duration-500 ease-out-expo sm:size-10 ${
            isOpen
              ? "rotate-45 bg-brand text-white shadow-none"
              : "bg-transparent text-ink shadow-[inset_0_0_0_1.5px_var(--color-sky-soft)] group-hover:shadow-[inset_0_0_0_1.5px_var(--color-sky)]"
          }`}
        >
          <span
            className={`absolute h-[1.75px] w-3.5 rounded-xs transition-colors duration-300 ${
              isOpen ? "bg-white" : "bg-ink"
            }`}
          />
          <span
            className={`absolute h-3.5 w-[1.75px] rounded-xs transition-colors duration-300 ${
              isOpen ? "bg-white" : "bg-ink"
            }`}
          />
        </span>
      </button>

      <div
        id={answerId}
        aria-hidden={!isOpen}
        // Keeps the founder link in a closed answer out of the keyboard order
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-1 pr-0 pb-5 pl-[2.625rem] sm:pr-8 sm:pb-6.5 sm:pl-[3.75rem]">
            <p className="max-w-[40rem] font-sans text-[0.9375rem] leading-relaxed text-body sm:text-base">
              <FounderNameText text={item.answer} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Searchable FAQ page with topic navigation and animated answer rows. */
export function FaqPageView({ content }: FaqPageViewProps) {
  const [search, setSearch] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState(
    content.categories[0]?.id ?? "",
  );
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(
    content.categories[0]?.items[0]?.id ?? null,
  );
  const query = search.trim().toLowerCase();

  const visibleCategories = useMemo(
    () =>
      content.categories
        .map((category) => ({
          ...category,
          items: filterCategory(category, query),
        }))
        .filter((category) => category.items.length > 0),
    [content.categories, query],
  );
  const visibleItems = useMemo(
    () => getAllItems(visibleCategories),
    [visibleCategories],
  );
  const questionCount = content.categories.reduce(
    (count, category) => count + category.items.length,
    0,
  );
  const expandedQuestionId = visibleItems.some(
    (item) => item.id === openQuestionId,
  )
    ? openQuestionId
    : (visibleItems[0]?.id ?? null);
  const countLabel = query
    ? content.hero.matchCountLabel
        .replace("{count}", String(visibleItems.length))
        .replace(
          "{label}",
          visibleItems.length === 1
            ? content.hero.matchSingular
            : content.hero.matchPlural,
        )
    : content.hero.questionCountLabel
        .replace("{count}", String(questionCount))
        .replace("{topics}", String(content.categories.length));

  useEffect(() => {
    const sections = visibleCategories
      .map((category) => document.getElementById(`faq-topic-${category.id}`))
      .filter((section): section is HTMLElement => section !== null);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategoryId(entry.target.getAttribute("data-topic") ?? "");
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [visibleCategories]);

  const scrollToCategory = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    document
      .getElementById(`faq-topic-${categoryId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const topicNavigation = (
    <nav aria-label={content.topicsLabel}>
      {content.categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => scrollToCategory(category.id)}
          aria-pressed={activeCategoryId === category.id}
          className={`group flex w-full items-center justify-between gap-3 py-2.75 text-left text-[0.9375rem] transition-colors duration-300 ${
            activeCategoryId === category.id
              ? "font-semibold text-ink"
              : "text-muted hover:text-ink"
          }`}
        >
          <span className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`h-0.5 rounded-full transition-all duration-500 ease-out-expo ${
                activeCategoryId === category.id
                  ? "w-[1.875rem] bg-brand"
                  : "w-[1.125rem] bg-sky-soft group-hover:w-[1.875rem]"
              }`}
            />
            {category.label}
          </span>
          <span className="font-mono text-xs text-sky-deep">
            {String(category.items.length).padStart(2, "0")}
          </span>
        </button>
      ))}
    </nav>
  );

  const supportCard = (
    <div className="rounded-[1.25rem] bg-ink p-6 text-white sm:p-6.5">
      <h2 className="font-display text-lg font-semibold sm:text-[1.1875rem]">
        {content.supportCard.title}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-white/70">
        <FounderNameText text={content.supportCard.description} />
      </p>
      <div className="mt-4.5">
        <ButtonLink
          href={content.supportCard.buttonHref}
          variant="primary"
          shape="pill"
          size="sm"
          withArrow
        >
          {content.supportCard.buttonLabel}
        </ButtonLink>
      </div>
    </div>
  );

  return (
    <>
      <section className="relative isolate overflow-hidden bg-night text-white">
        <div
          aria-hidden="true"
          className="absolute -top-[12.5rem] -right-[13.75rem] size-[56.25rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.5),transparent)]"
        />
        <div
          aria-hidden="true"
          className="animate-faq-drift absolute inset-0 bg-[radial-gradient(rgba(169,203,234,0.18)_1px,transparent_1.2px)] bg-size-[26px_26px] [-webkit-mask-image:radial-gradient(60%_80%_at_20%_20%,black,transparent_75%)] [mask-image:radial-gradient(60%_80%_at_20%_20%,black,transparent_75%)]"
        />
        <div className="absolute inset-x-0 bottom-0 z-10 h-1.5 bg-gradient-to-r from-sky-soft to-sky" />

        <div className="relative mx-auto grid max-w-[90rem] grid-cols-1 items-end gap-9 px-5 pt-14 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_32.5rem] lg:gap-20 lg:px-20 lg:pt-[4.5rem] lg:pb-[5.25rem]">
          <div>
            <Eyebrow
              dashes="start"
              dashClassName="bg-brand-bright"
              className="animate-fade-up text-sky-soft"
            >
              {content.hero.eyebrow}
            </Eyebrow>
            <h1 className="mt-5 font-display text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.025em] text-white sm:text-5xl lg:mt-[1.375rem] lg:text-[4.25rem] lg:leading-[1.04]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="animate-line-rise block">{content.hero.title.lead}</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="animate-line-rise block text-brand-bright [animation-delay:100ms]">
                  {content.hero.title.highlight}
                </span>
              </span>
            </h1>
            <p className="animate-fade-up mt-4 max-w-[35rem] text-base leading-relaxed text-white/70 [animation-delay:200ms] sm:text-lg sm:leading-[1.6]">
              {content.hero.description}
            </p>
          </div>

          <div className="animate-fade-up [animation-delay:250ms]">
            <label className="flex h-14 items-center gap-3 rounded-2xl bg-white px-5 text-muted shadow-[0_1.5rem_3.125rem_-1.5rem_rgba(0,0,0,0.8)] transition-shadow duration-300 focus-within:shadow-[0_0_0_2px_var(--color-sky),0_1.5rem_3.125rem_-1.5rem_rgba(0,0,0,0.8)] sm:h-[3.75rem]">
              <Search aria-hidden="true" className="size-[1.125rem] shrink-0" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label={content.hero.searchLabel}
                placeholder={content.hero.searchPlaceholder}
                autoComplete="off"
                className="h-full min-w-0 flex-1 bg-transparent font-sans text-base text-ink outline-none placeholder:text-muted"
              />
            </label>
            <p
              aria-live="polite"
              className="mt-3.5 font-mono text-xs tracking-[0.08em] text-white/60 uppercase"
            >
              {countLabel}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pt-7 pb-14 sm:pt-8 sm:pb-20 lg:pt-[5.5rem] lg:pb-28">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
          <div className="-mx-5 mb-8 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:hidden">
            <div className="flex w-max gap-2 pr-5 sm:pr-8">
              {content.categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => scrollToCategory(category.id)}
                  aria-pressed={activeCategoryId === category.id}
                  className={`inline-flex h-10 flex-none items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors ${
                    activeCategoryId === category.id
                      ? "bg-brand text-white shadow-[inset_0_0_0_1px_var(--color-brand)]"
                      : "bg-[#F3F7FC] text-ink shadow-[inset_0_0_0_1px_var(--color-sky-soft)]"
                  }`}
                >
                  {category.label}
                  <span
                    className={`font-mono text-xs ${
                      activeCategoryId === category.id ? "text-white/75" : "text-sky-deep"
                    }`}
                  >
                    {String(category.items.length).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-24">
            <aside className="hidden lg:sticky lg:top-[6.25rem] lg:block">
              <p className="mb-2 font-mono text-xs tracking-[0.08em] text-muted uppercase">
                {content.topicsLabel}
              </p>
              {topicNavigation}
              <div className="mt-8">{supportCard}</div>
            </aside>

            <div className="min-w-0 lg:max-w-[51.25rem]">
              {visibleCategories.length === 0 ? (
                <p className="rounded-[1.125rem] bg-panel p-7 text-base text-body">
                  {content.emptyState}
                </p>
              ) : (
                <div className="space-y-14 sm:space-y-16 lg:space-y-[4.5rem]">
                  {visibleCategories.map((category) => (
                    <section
                      key={category.id}
                      id={`faq-topic-${category.id}`}
                      data-topic={category.id}
                      aria-labelledby={`faq-heading-${category.id}`}
                      className="scroll-mt-24"
                    >
                      <p className="font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                        {category.number} · {category.label}
                      </p>
                      <h2
                        id={`faq-heading-${category.id}`}
                        className="mt-3 font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[2rem]"
                      >
                        {category.title}
                      </h2>
                      <div className="mt-5">
                        {category.items.map((item, index) => (
                          <FaqQuestion
                            key={item.id}
                            item={item}
                            isOpen={expandedQuestionId === item.id}
                            onToggle={() =>
                              setOpenQuestionId((current) =>
                                current === item.id ? null : item.id,
                              )
                            }
                            isLast={index === category.items.length - 1}
                          />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-12 lg:hidden">{supportCard}</div>
        </div>
      </section>
    </>
  );
}
