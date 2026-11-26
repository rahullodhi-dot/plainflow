"use client";

import type { CaseStudiesPageContent } from "@/types";

interface CaseStudiesFilterProps {
  categories: CaseStudiesPageContent["filterCategories"];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

/**
 * Filter bar for the case studies directory.
 *
 * Allows visitors to filter case studies by industry.
 */
export function CaseStudiesFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CaseStudiesFilterProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.id;

        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className={`cursor-pointer rounded-full px-5 py-2.5 font-sans text-sm font-medium transition-all duration-300 ${
              isSelected
                ? "bg-ink text-white shadow-md"
                : "border border-ink/15 bg-white text-body hover:border-ink/40 hover:text-ink"
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
