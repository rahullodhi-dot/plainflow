import type { Metadata } from "next";

import { ProductShowcase } from "@/components/sections/solutions/ProductShowcase";
import { SolutionsCta } from "@/components/sections/solutions/SolutionsCta";
import { SolutionsFaq } from "@/components/sections/solutions/SolutionsFaq";
import { SolutionsHero } from "@/components/sections/solutions/SolutionsHero";
import { SolutionsPillars } from "@/components/sections/solutions/SolutionsPillars";
import { UseCaseCard } from "@/components/sections/solutions/UseCaseCard";
import { solutionsContent } from "@/data/solutions";

export const metadata: Metadata = {
  // Search engines treat this address as the real one, whatever host served the page
  alternates: { canonical: "/product-and-solutions" },
  title: solutionsContent.metadata.title,
  description: solutionsContent.metadata.description,
  openGraph: {
    title: solutionsContent.metadata.title,
    description: solutionsContent.metadata.description,
  },
};

/**
 * Product & Solutions Page (/product-and-solutions, also re-exported at /solutions).
 *
 * Mirrors Solutions.dc.html & SolutionsR.dc.html:
 * 1. Dark atmosphere Hero with radial glow and 6-use-case quick-jump matrix.
 * 2. Interactive "See the product" 6-screen showcase; the tabs switch the screen. The team asked for it near the top.
 * 3. 6 alternating Use Case Deep-Dive Cards with illustrations, bullets, and case study links.
 * 4. "How Plainflow works." 3-step animated workflow (Understand, Automate, Control).
 * 5. 2-Column FAQ section with sticky intro/card and accordion.
 * 6. Closing CTA banner card.
 */
export default function ProductAndSolutionsPage() {
  const { hero, useCases, messyPartLabel, relatedLabel, productShowcase, pillars, faq, cta } = solutionsContent;

  return (
    <>
      {/* Hero section */}
      <SolutionsHero hero={hero} useCases={useCases} />

      {/* Interactive "See the product" 6-screen showcase */}
      <ProductShowcase showcase={productShowcase} />

      {/* 6 Use Case Deep-Dive Cards */}
      <div className="pb-12 lg:pb-24">
        {useCases.map((useCase, index) => (
          <UseCaseCard
            key={useCase.id}
            useCase={useCase}
            index={index}
            related={useCase.related.flatMap((id) => useCases.filter((other) => other.id === id))}
            messyPartLabel={messyPartLabel}
            relatedLabel={relatedLabel}
          />
        ))}
      </div>

      {/* How Plainflow works: 3 animated workflow steps */}
      <SolutionsPillars pillars={pillars} />

      {/* Solutions FAQ */}
      <SolutionsFaq faq={faq} />

      {/* Closing CTA */}
      <SolutionsCta cta={cta} />
    </>
  );
}
