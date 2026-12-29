import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyArticle, caseStudySectionIds } from "@/components/sections/case-study/CaseStudyArticle";
import { CaseStudyDetailHero } from "@/components/sections/case-study/CaseStudyDetailHero";
import { CaseStudyRail, type TocItem } from "@/components/sections/case-study/CaseStudyRail";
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
    alternates: { canonical: `/case-studies/${study.slug}` },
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
 * 3. Sticky contents rail with a mini demo card.
 * 4. The story, following the case study document: impact, challenge and messy parts,
 *    approach, what the team uncovered, before and after table with the quote, video.
 * 5. More customer stories 2-column grid.
 * 6. This story's own FAQ, then the closing banner with this story's help line.
 */
export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudiesContent.studies.find((s) => s.slug === slug);

  if (!study) {
    notFound();
  }

  const { article, rail } = caseStudiesContent;
  const tocItems: TocItem[] = [
    { id: caseStudySectionIds.impact, label: article.impact.eyebrow },
    { id: caseStudySectionIds.challenge, label: article.challenge.eyebrow },
    { id: caseStudySectionIds.approach, label: article.approach.eyebrow },
    { id: caseStudySectionIds.uncovered, label: article.uncovered.eyebrow },
    { id: caseStudySectionIds.outcome, label: article.outcome.eyebrow },
    { id: caseStudySectionIds.voices, label: article.voices.eyebrow },
    { id: "cd-rel", label: rail.relatedLabel },
  ];

  // Each story has its own questions; the general case study FAQ is only a fallback.
  const faq = study.detail
    ? {
        ...caseStudiesContent.faq,
        items: study.detail.faq.map((item, index) => ({
          id: `${study.slug}-q${index + 1}`,
          number: String(index + 1).padStart(2, "0"),
          ...item,
        })),
      }
    : caseStudiesContent.faq;

  const cta = study.detail
    ? { ...caseStudiesContent.cta, eyebrow: caseStudiesContent.detailCtaEyebrow, subtitle: study.detail.helpText }
    : caseStudiesContent.cta;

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
            <CaseStudyRail items={tocItems} labels={rail} />

            {/* The story */}
            <CaseStudyArticle study={study} labels={article} />
          </div>
        </div>
      </div>

      {/* 4. More Customer Stories */}
      <CaseStudyRelated currentSlug={study.slug} studies={caseStudiesContent.studies} />

      {/* 5. This story's FAQ */}
      <CaseStudiesFaq faq={faq} variant="detail" />

      {/* 6. Closing CTA */}
      <CaseStudiesCta cta={cta} variant="detail" />
    </>
  );
}
