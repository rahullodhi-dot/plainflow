"use client";

import { useState } from "react";

import type { CaseStudiesPageContent, CaseStudyItem } from "@/types";
import { CaseStudiesFilter } from "./CaseStudiesFilter";
import { CaseStudyCard } from "./CaseStudyCard";

interface CaseStudiesListProps {
  categories: CaseStudiesPageContent["filterCategories"];
  studies: CaseStudyItem[];
}

/**
 * Filterable case studies directory list.
 *
 * Allows visitors to filter case study deep-dives by industry (Healthcare, Fintech, Payments)
 * or browse all stories.
 */
export function CaseStudiesList({ categories, studies }: CaseStudiesListProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredStudies = studies.filter((study) => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "healthcare") {
      return study.industry.toLowerCase().includes("healthcare");
    }
    if (selectedCategory === "fintech") {
      return study.industry.toLowerCase().includes("fintech");
    }
    if (selectedCategory === "payments") {
      return study.industry.toLowerCase().includes("payments");
    }
    return true;
  });

  return (
    <section className="bg-white pt-16 sm:pt-20 lg:pt-24">
      {/* Category Filter Pills */}
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <CaseStudiesFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      {/* Case Studies Deep Dive Cards */}
      <div className="mt-8">
        {filteredStudies.map((study, index) => (
          <CaseStudyCard key={study.id} study={study} index={index} />
        ))}
      </div>
    </section>
  );
}
