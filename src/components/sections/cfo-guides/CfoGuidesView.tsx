"use client";

import { useCallback, useState } from "react";

import { CfoFaq } from "./CfoFaq";
import { CfoGuidesHero } from "./CfoGuidesHero";
import { CfoNewsletter } from "./CfoNewsletter";
import { FeaturedFieldGuide } from "./FeaturedFieldGuide";
import { GuideDownloadModal } from "./GuideDownloadModal";
import { GuideLibrary } from "./GuideLibrary";
import type { CfoGuideDownload, CfoGuideItem, CfoGuidesPageContent } from "@/types";

interface CfoGuidesViewProps {
  content: CfoGuidesPageContent;
}

/**
 * CFO Guides interactive view.
 *
 * Opens the download form for the featured field guide or any guide in the library.
 */
export function CfoGuidesView({ content }: CfoGuidesViewProps) {
  const { hero, featured, library, downloadForm, newsletter, faq } = content;
  const [selectedGuide, setSelectedGuide] = useState<CfoGuideDownload | null>(null);

  const handleOpenFeatured = () => {
    setSelectedGuide({
      title: featured.title,
      coverImage: featured.coverImage,
      meta: featured.downloadMeta,
      pdfUrl: featured.pdfUrl,
    });
  };

  const handleSelectGuide = (guide: CfoGuideItem) => {
    setSelectedGuide({
      title: guide.title,
      coverImage: guide.image,
      meta: downloadForm.guideMetaTemplate
        .replace("{format}", guide.format)
        .replace("{pages}", String(guide.pages)),
      pdfUrl: guide.pdfUrl ?? featured.pdfUrl,
    });
  };

  const handleClose = useCallback(() => setSelectedGuide(null), []);

  return (
    <>
      <CfoGuidesHero hero={hero} />

      <FeaturedFieldGuide featured={featured} onOpenGuide={handleOpenFeatured} />

      <GuideLibrary library={library} onSelectGuide={handleSelectGuide} />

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
