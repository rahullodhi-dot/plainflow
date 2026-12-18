import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyArticle } from "@/components/sections/case-study/CaseStudyArticle";
import { CaseStudyDetailHero } from "@/components/sections/case-study/CaseStudyDetailHero";
import { CaseStudyRail } from "@/components/sections/case-study/CaseStudyRail";
import { CaseStudyRelated } from "@/components/sections/case-study/CaseStudyRelated";
import { CaseStudyResults } from "@/components/sections/case-study/CaseStudyResults";
import { CaseStudiesCta } from "@/components/sections/case-studies/CaseStudiesCta";
import { CaseStudiesFaq } from "@/components/sections/case-studies/CaseStudiesFaq";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { caseStudiesContent } from "@/data/caseStudies";

interface CaseStudyPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const instant = false;

export function generateStaticParams() {
  return caseStudiesContent.studies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudiesContent.studies.find((s) => s.slug === slug);

  if (!study) {
    return {
      title: "Case Study Not Found | Plainflow",
    };
  }

  return {
    title: `${study.heading} | Plainflow Case Study`,
    description: study.lead,
    openGraph: {
      title: `${study.heading} | Plainflow Case Study`,
      description: study.lead,
      images: [study.image],
    },
  };
}

/**
 * Individual Case Study Deep-Dive Page (/case-studies/[slug]).
 *
 * Sourced directly from CaseStudy.dc.html:
 * 1. Dark atmosphere Hero with breadcrumbs, glance stats, and big badge callout.
 * 2. Results strip: the outcome and three results, each with the old situation below.
 * 3. Sticky TOC Rail with scrollspy and mini demo walkthrough card.
 * 4. Deep-dive story article:
 *    - The challenge ("Where things stood.")
 *    - The approach ("How Plainflow helped." with 3-step vertical timeline)
 *    - The outcome ("What changed." with Before/After comparison & pull quote)
 *    - In their words (Video case study card)
 * 5. More customer stories 2-column grid.
 * 6. Case studies FAQ & Closing CTA banner.
 */
export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudiesContent.studies.find((s) => s.slug === slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      <ScrollProgressBar />

      {/* 1. Case Study Hero */}
      <CaseStudyDetailHero study={study} />

      {/* 2. Results strip */}
      {study.detail && (
        <CaseStudyResults labels={caseStudiesContent.resultsStrip} detail={study.detail} />
      )}

      {/* 3. Main Body with Sticky TOC Rail and Deep-Dive Article */}
      <div className="bg-white pt-11 pb-4 lg:pt-18 lg:pb-30">
        <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
          <div className="grid grid-cols-1 items-start lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-30">
            {/* Sticky Navigation Rail */}
            <CaseStudyRail />

            {/* Article Sections (Challenge, Approach, Outcome, Video) */}
            <CaseStudyArticle study={study} />
          </div>
        </div>
      </div>

      {/* 4. More Customer Stories */}
      <CaseStudyRelated currentSlug={study.slug} studies={caseStudiesContent.studies} />

      {/* 5. Case Studies FAQ */}
      <CaseStudiesFaq faq={caseStudiesContent.faq} variant="detail" />

      {/* 6. Closing CTA */}
      <CaseStudiesCta cta={caseStudiesContent.cta} variant="detail" />
    </>
  );
}
