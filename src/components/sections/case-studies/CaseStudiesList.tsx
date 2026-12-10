import type { CaseStudiesPageContent, CaseStudyItem } from "@/types";
import { CaseStudyCard } from "./CaseStudyCard";

interface CaseStudiesListProps {
  categories: CaseStudiesPageContent["filterCategories"];
  studies: CaseStudyItem[];
}

/**
 * Case studies directory list.
 * Renders all case study deep-dives directly in sequence per CaseStudies.dc.html.
 */
export function CaseStudiesList({ studies }: CaseStudiesListProps) {
  return (
    <div className="bg-white">
      {studies.map((study, index) => (
        <CaseStudyCard key={study.id} study={study} index={index} />
      ))}
    </div>
  );
}
