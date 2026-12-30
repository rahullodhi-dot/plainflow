import type { CaseStudyItem } from "@/types";
import { CaseStudyCard } from "./CaseStudyCard";

interface CaseStudiesListProps {
  studies: CaseStudyItem[];
  storyLabel: string;
  readStoryLabel: string;
}

/**
 * Case studies directory list.
 * Renders all case study deep-dives directly in sequence per CaseStudies.dc.html.
 */
export function CaseStudiesList({ studies, storyLabel, readStoryLabel }: CaseStudiesListProps) {
  return (
    <div id="stories" className="scroll-mt-18 bg-white pt-14 lg:pt-[5.5rem]">
      {studies.map((study, index) => (
        <CaseStudyCard
          key={study.id}
          study={study}
          index={index}
          storyLabel={storyLabel}
          readStoryLabel={readStoryLabel}
        />
      ))}
    </div>
  );
}
