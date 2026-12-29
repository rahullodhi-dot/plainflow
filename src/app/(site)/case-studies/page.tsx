import type { Metadata } from "next";

import { CaseStudiesCta } from "@/components/sections/case-studies/CaseStudiesCta";
import { CaseStudiesFaq } from "@/components/sections/case-studies/CaseStudiesFaq";
import { CaseStudiesHero } from "@/components/sections/case-studies/CaseStudiesHero";
import { CaseStudiesList } from "@/components/sections/case-studies/CaseStudiesList";
import { CaseStudiesQuotes } from "@/components/sections/case-studies/CaseStudiesQuotes";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { caseStudiesContent } from "@/data/caseStudies";

export const metadata: Metadata = {
  // Search engines treat this address as the real one, whatever host served the page
  alternates: { canonical: "/case-studies" },
  title: caseStudiesContent.metadata.title,
  description: caseStudiesContent.metadata.description,
  openGraph: {
    title: caseStudiesContent.metadata.title,
    description: caseStudiesContent.metadata.description,
  },
};

/**
 * Case Studies Directory Page (/case-studies).
 *
 * Sourced directly from CaseStudies.dc.html:
 * 1. Dark hero with the consolidation staging visual and a link into the stories.
 * 2. Five alternating customer story features.
 * 3. Finance leader quote slider.
 * 4. Case studies FAQ and closing CTA banner.
 */
export default function CaseStudiesPage() {
  const { hero, stories, studies, testimonials, faq, cta } =
    caseStudiesContent;

  return (
    <>
      <ScrollProgressBar />

      {/* 1. Hero and consolidation staging visual */}
      <CaseStudiesHero hero={hero} />

      {/* 2. Full customer stories */}
      <CaseStudiesList
        studies={studies}
        storyLabel={stories.numberLabel}
        readStoryLabel={stories.linkLabel}
      />

      {/* 3. Customer quote testimonials */}
      <CaseStudiesQuotes testimonials={testimonials} />

      {/* 4. Case studies FAQ */}
      <CaseStudiesFaq faq={faq} />

      {/* 5. Closing CTA */}
      <CaseStudiesCta cta={cta} />
    </>
  );
}
