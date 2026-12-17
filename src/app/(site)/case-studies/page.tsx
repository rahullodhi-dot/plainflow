import type { Metadata } from "next";

import { CaseStudiesCta } from "@/components/sections/case-studies/CaseStudiesCta";
import { CaseStudiesFaq } from "@/components/sections/case-studies/CaseStudiesFaq";
import { CaseStudiesHero } from "@/components/sections/case-studies/CaseStudiesHero";
import { CaseStudiesImpact } from "@/components/sections/case-studies/CaseStudiesImpact";
import { CaseStudiesIndex } from "@/components/sections/case-studies/CaseStudiesIndex";
import { CaseStudiesList } from "@/components/sections/case-studies/CaseStudiesList";
import { CaseStudiesQuotes } from "@/components/sections/case-studies/CaseStudiesQuotes";
// Hidden for now with the section below.
// import { CustomerVoices } from "@/components/sections/case-studies/CustomerVoices";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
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
 * 2. Impact at a glance (#impact): three oversized results.
 * 3. Story cards (#stories) that jump to each full story below.
 * 4. Customer Voices video section (#voices) with featured video and 3 video testimonials. Hidden for now.
 * 5. Full story sections (#s1, #s2, #s3).
 * 6. Finance leader quote slider.
 * 7. Case studies FAQ with sticky Naveen callout card and accordion.
 * 8. Closing "Your story is next" CTA banner.
 */
export default function CaseStudiesPage() {
  const { hero, impact, stories, studies, testimonials, faq, cta } =
    caseStudiesContent;

  return (
    <>
      <ScrollProgressBar />

      {/* 1. Hero with metrics & staging visual */}
      <CaseStudiesHero hero={hero} />

      {/* 2. Impact at a glance */}
      <CaseStudiesImpact impact={impact} />

      {/* 3. Story cards */}
      <CaseStudiesIndex stories={stories} studies={studies} />

      {/* 4. Customer video voices (#voices). Hidden for now: to bring it back, uncomment this line
          and the import, and add `voices` to the destructured content above. */}
      {/* <CustomerVoices voices={voices} /> */}

      {/* 5. Full stories (#s1, #s2, #s3) */}
      <CaseStudiesList studies={studies} />

      {/* 6. Customer quote testimonials */}
      <CaseStudiesQuotes testimonials={testimonials} />

      {/* 7. Case studies FAQ */}
      <CaseStudiesFaq faq={faq} />

      {/* 8. Closing CTA */}
      <CaseStudiesCta cta={cta} />
    </>
  );
}
