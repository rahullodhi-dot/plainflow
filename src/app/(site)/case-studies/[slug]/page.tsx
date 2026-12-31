import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyArticle, caseStudySectionIds } from "@/components/sections/case-study/CaseStudyArticle";
import { CaseStudyDetailHero } from "@/components/sections/case-study/CaseStudyDetailHero";
import { CaseStudyRail, type TocItem } from "@/components/sections/case-study/CaseStudyRail";
import { CaseStudyRelated } from "@/components/sections/case-study/CaseStudyRelated";
import { CaseStudyResults } from "@/components/sections/case-study/CaseStudyResults";
import { CaseStudySchema } from "@/components/sections/case-study/CaseStudySchema";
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
      title: "Case Study Not Found",
    };
  }

  return {
    alternates: { canonical: `/case-studies/${study.slug}` },
    title: `${study.heading.replace(/\.$/, "")} | Case Study`,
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
 * 1. Dark hero: the customer's sector, the headline and a photo.
 * 2. Key results in three or four columns.
 * 3. Sticky contents rail beside the story: quote, impact, challenge, approach and
 *    what the team uncovered, then the before and after table.
 * 4. The next two customer stories, with links to a related article and the solutions page.
 * 5. This story's own FAQ, then the closing banner written for this story.
 */
export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudiesContent.studies.find((s) => s.slug === slug);

  if (!study) {
    notFound();
  }

  const { article, rail, related } = caseStudiesContent;
  const tocItems: TocItem[] = [
    { id: caseStudySectionIds.quote, label: article.quote.railLabel },
    { id: caseStudySectionIds.impact, label: article.impact.railLabel },
    { id: caseStudySectionIds.challenge, label: article.challenge.railLabel },
    { id: caseStudySectionIds.approach, label: article.approach.railLabel },
    { id: caseStudySectionIds.outcome, label: article.outcome.railLabel },
    { id: "cd-rel", label: related.railLabel },
  ];

  // Each story has its own questions; the general case study FAQ is only a fallback.
  const faq = study.detail
    ? {
        ...caseStudiesContent.faq,
        title: caseStudiesContent.detailFaqTitle,
        items: study.detail.faq.map((item, index) => ({
          id: `${study.slug}-q${index + 1}`,
          number: String(index + 1).padStart(2, "0"),
          ...item,
        })),
      }
    : caseStudiesContent.faq;

  const cta = study.detail
    ? { ...caseStudiesContent.cta, eyebrow: caseStudiesContent.detailCtaEyebrow, ...study.detail.cta }
    : caseStudiesContent.cta;

  return (
    <>
      <ScrollProgressBar />

      {/* 1. Case Study Hero */}
      <CaseStudyDetailHero study={study} backLabel={caseStudiesContent.backLabel} />

      {/* 2. Key results */}
      {study.detail && (
        <CaseStudyResults label={caseStudiesContent.keyResultsLabel} results={study.detail.keyResults} />
      )}

      {/* 3. Main Body with Sticky TOC Rail and Deep-Dive Article */}
      <div className="bg-white pt-11 pb-4 lg:pt-18 lg:pb-30" itemScope itemType="https://schema.org/Article">
        <CaseStudySchema study={study} />
        <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
          <div className="grid grid-cols-1 items-start lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-30">
            {/* Sticky Navigation Rail */}
            <CaseStudyRail items={tocItems} labels={rail} />

            {/* The story */}
            {study.detail && <CaseStudyArticle study={study} detail={study.detail} labels={article} />}
          </div>
        </div>
      </div>

      {/* 4. More Customer Stories */}
      <CaseStudyRelated currentSlug={study.slug} studies={caseStudiesContent.studies} labels={related} />

      {/* 5. This story's FAQ */}
      <CaseStudiesFaq faq={faq} variant="detail" />

      {/* 6. Closing CTA */}
      <CaseStudiesCta cta={cta} variant="detail" />
    </>
  );
}
