"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CfoGuideItem, CfoGuidesPageContent } from "@/types";

interface GuideLibraryProps {
  library: CfoGuidesPageContent["library"];
  onSelectGuide: (guide: CfoGuideItem) => void;
}

/**
 * CFO Guides Library section with topic filters, search, and 3D book cards.
 *
 * Sourced directly from CFOGuides.dc.html (#library):
 * Displays practical finance playbooks in a 3-column responsive grid
 * with custom 3D page-turn book mockups and instant download drawer trigger.
 */
export function GuideLibrary({ library, onSelectGuide }: GuideLibraryProps) {
  const { eyebrow, title, searchPlaceholder, categories, guides } = library;

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGuides = guides.filter((guide) => {
    const matchesCategory =
      activeCategory === "All" ||
      guide.category.toLowerCase().includes(activeCategory.toLowerCase());
    const matchesSearch =
      searchQuery.trim() === "" ||
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="library" className="bg-white pb-20 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        {/* Header & Search Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <Eyebrow dashes="start">{eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {title}
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-80 lg:w-88">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-body" />
            <input
              type="search"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full rounded-full border border-sky-soft/60 bg-[#F7F7F8] pr-4 pl-11 text-sm text-ink placeholder:text-body focus:border-sky-deep focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Filter Categories Chips */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-full px-4.5 py-2 font-sans text-xs font-medium transition-all duration-300 sm:text-sm ${
                  isSelected
                    ? "bg-ink text-white shadow-md"
                    : "border border-ink/15 bg-white text-body hover:border-ink/40 hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3-Column Guides Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
          {filteredGuides.map((guide, idx) => (
            <Reveal key={guide.id} delay={idx * 80}>
              <div
                onClick={() => onSelectGuide(guide)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.5rem] border border-sky-soft/60 bg-white p-5 shadow-xs transition-all duration-500 hover:-translate-y-1.5 hover:border-sky-soft hover:shadow-xl"
              >
                {/* 3D Book Cover Container */}
                <div className="relative flex h-[16rem] w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#1C1C24] to-[#0A0A0E] p-6 shadow-inner">
                  <div className="relative h-[13.5rem] w-[9.5rem] transition-transform duration-500 group-hover:scale-105">
                    {/* Layered page shadow effects */}
                    <div className="absolute inset-0 translate-x-2.5 translate-y-1.5 rotate-[2.5deg] rounded-r-md bg-[#E6E6EA]" />
                    <div className="absolute inset-0 translate-x-1 translate-y-0.5 rotate-[1deg] rounded-r-md bg-white/90" />

                    {/* Front cover */}
                    <div className="absolute inset-0 overflow-hidden rounded-r-md rounded-l-xs bg-[#0C0C12] shadow-2xl">
                      <Image
                        src={guide.image}
                        alt={guide.title}
                        fill
                        className="object-cover"
                      />
                      {/* Spine depth shadow */}
                      <div className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/60 to-transparent" />
                      {/* Cover sheen */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />

                      {/* Header overlay */}
                      <div className="absolute inset-x-2 top-2 flex justify-between font-mono text-[0.5625rem] text-white/80">
                        <span>CFO GUIDE</span>
                        <span>N° {guide.number}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Guide Meta & Info */}
                <div className="flex flex-1 flex-col pt-5">
                  <p className="font-mono text-xs font-medium tracking-[0.06em] text-sky-deep uppercase">
                    {guide.category} · {guide.format} · {guide.pages} pages
                  </p>

                  <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-brand sm:text-xl">
                    {guide.title}
                  </h3>

                  <p className="mt-2 font-sans text-sm leading-relaxed text-[#4A4A52]">
                    {guide.description}
                  </p>

                  <div className="mt-auto pt-5">
                    <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-all group-hover:translate-x-1 group-hover:text-brand-bright">
                      <span>Get the free guide</span>
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Empty Search State */}
        {filteredGuides.length === 0 && (
          <div className="mt-12 rounded-[1.5rem] bg-[#F7F7F8] p-12 text-center">
            <p className="font-display text-lg font-semibold text-ink">
              No guides match that search.
            </p>
            <p className="mt-2 font-sans text-sm text-[#6B6B74]">
              Try another keyword, or browse all topics.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
