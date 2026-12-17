"use client";

import { useCallback, useState } from "react";

import { CfoFaq } from "./CfoFaq";
import { CfoGuidesHero } from "./CfoGuidesHero";
import { CfoNewsletter } from "./CfoNewsletter";
import { GuideDownloadModal } from "./GuideDownloadModal";
import { GuideShowcase } from "./GuideShowcase";
import type { CfoGuideDownload, CfoGuideItem, CfoGuidesPageContent } from "@/types";

interface CfoGuidesViewProps {
  content: CfoGuidesPageContent;
}

/**
 * CFO Guides interactive view.
 *
 * Opens the download form for whichever guide the visitor picks.
 */
export function CfoGuidesView({ content }: CfoGuidesViewProps) {
  const { hero, guides, guideLabels, downloadForm, newsletter, faq } = content;
  const [selectedGuide, setSelectedGuide] = useState<CfoGuideDownload | null>(null);

  const handleSelectGuide = (guide: CfoGuideItem) => {
    setSelectedGuide({
      title: guide.title,
      coverImage: guide.image,
      meta: downloadForm.guideMetaTemplate
        .replace("{format}", guide.format)
        .replace("{pages}", String(guide.pages)),
      pdfUrl: guide.pdfUrl,
    });
  };

  const handleClose = useCallback(() => setSelectedGuide(null), []);

  return (
    <>
      <CfoGuidesHero hero={hero} guides={guides} />

      <section className="bg-white px-5 pb-20 sm:px-8 sm:pb-24 lg:px-20 lg:pb-28">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-8 lg:gap-12">
          {guides.map((guide, index) => (
            <GuideShowcase
              key={guide.id}
              guide={guide}
              labels={guideLabels}
              tone={index % 2 === 0 ? "dark" : "light"}
              onDownload={() => handleSelectGuide(guide)}
            />
          ))}
        </div>
      </section>

      <CfoNewsletter newsletter={newsletter} />

      <CfoFaq faq={faq} />

      <GuideDownloadModal
        guide={selectedGuide}
        content={downloadForm}
        onClose={handleClose}
      />
    </>
  );
}
