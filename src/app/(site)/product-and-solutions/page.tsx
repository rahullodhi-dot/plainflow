import type { Metadata } from "next";

import { SolutionsCta } from "@/components/sections/solutions/SolutionsCta";
import { SolutionsFaq } from "@/components/sections/solutions/SolutionsFaq";
import { SolutionsHero } from "@/components/sections/solutions/SolutionsHero";
import { SolutionsNav } from "@/components/sections/solutions/SolutionsNav";
import { SolutionsPillars } from "@/components/sections/solutions/SolutionsPillars";
import { UseCaseCard } from "@/components/sections/solutions/UseCaseCard";
import { solutionsContent } from "@/data/solutions";

export const metadata: Metadata = {
  title: solutionsContent.metadata.title,
  description: solutionsContent.metadata.description,
  openGraph: {
    title: solutionsContent.metadata.title,
    description: solutionsContent.metadata.description,
  },
};

/**
 * Product & Solutions Page (/product-and-solutions).
 *
 * Full deep-dive page mirroring Solutions.dc.html:
 * 1. Dark atmosphere Hero with radial glow and 6-use-case quick jumper matrix.
 * 2. Sticky Sub-Nav with dynamic IntersectionObserver highlight tracking.
 * 3. 6 alternating Use Case Deep Dive Cards (Visual image, watermark, messy part callout, 3 steps, outcome link).
 * 4. 3-Pillar Methodology ("Plain is understanding. Flow is action.").
 * 5. 2-Column FAQ section with sticky Naveen callout card and accordion.
 * 6. Closing Use Case CTA banner card.
 */
export default function ProductAndSolutionsPage() {
  const { hero, useCases, pillars, faq, cta } = solutionsContent;

  return (
    <>
      {/* Hero section */}
      <SolutionsHero hero={hero} useCases={useCases} />

      {/* The wrapper ends the sticky sub-navigation after the last use case */}
      <div>
        {/* Sticky Sub-navigation */}
        <SolutionsNav useCases={useCases} />

        {/* 6 Use Case Deep-Dive Cards */}
        <div className="flex flex-col gap-8 pb-16 lg:gap-12 lg:pb-24">
          {useCases.map((useCase, index) => (
            <UseCaseCard key={useCase.id} useCase={useCase} index={index} />
          ))}
        </div>
      </div>

      {/* Behind every use case: 3 Pillars */}
      <SolutionsPillars pillars={pillars} />

      {/* Solutions FAQ */}
      <SolutionsFaq faq={faq} />

      {/* Closing CTA */}
      <SolutionsCta cta={cta} />
    </>
  );
}
