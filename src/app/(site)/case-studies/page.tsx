import type { Metadata } from "next";

import { CaseStudiesCta } from "@/components/sections/case-studies/CaseStudiesCta";
import { CaseStudiesFaq } from "@/components/sections/case-studies/CaseStudiesFaq";
import { CaseStudiesHero } from "@/components/sections/case-studies/CaseStudiesHero";
import { CaseStudiesList } from "@/components/sections/case-studies/CaseStudiesList";
import { CaseStudiesQuotes } from "@/components/sections/case-studies/CaseStudiesQuotes";
import { CustomerVoices } from "@/components/sections/case-studies/CustomerVoices";
import { caseStudiesContent } from "@/data/caseStudies";

export const metadata: Metadata = {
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
 * 1. Dark atmosphere Hero with proof metrics counter and consolidation staging visual.
 * 2. Customer Voices video section (#voices) with featured video and 3 video testimonials.
 * 3. Filterable Case Studies directory (All, Healthcare, Fintech, Payments) with deep-dive cards.
 * 4. Finance leader quote cards with Space Grotesk quotation typography.
 * 5. Case studies FAQ with sticky Naveen callout card and accordion.
 * 6. Closing "Your story is next" CTA banner.
 */
export default function CaseStudiesPage() {
  const { hero, filterCategories, studies, voices, testimonials, faq, cta } =
    caseStudiesContent;

  return (
    <>
      {/* 1. Hero with metrics & staging visual */}
      <CaseStudiesHero hero={hero} />

      {/* 2. Customer video voices (#voices) */}
      <CustomerVoices voices={voices} />

      {/* 3. Filterable case study cards (#s1, #s2, #s3) */}
      <CaseStudiesList categories={filterCategories} studies={studies} />

      {/* 4. Customer quote testimonials */}
      <CaseStudiesQuotes testimonials={testimonials} />

      {/* 5. Case studies FAQ */}
      <CaseStudiesFaq faq={faq} />

      {/* 6. Closing CTA */}
      <CaseStudiesCta cta={cta} />
    </>
  );
}
