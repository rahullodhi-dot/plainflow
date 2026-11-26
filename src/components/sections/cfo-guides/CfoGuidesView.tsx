"use client";

import { useState } from "react";

import { CfoFaq } from "./CfoFaq";
import { CfoGuidesHero } from "./CfoGuidesHero";
import { CfoNewsletter } from "./CfoNewsletter";
import { FeaturedFieldGuide } from "./FeaturedFieldGuide";
import { GuideDownloadModal } from "./GuideDownloadModal";
import { GuideLibrary } from "./GuideLibrary";
import type { CfoGuideItem, CfoGuidesPageContent } from "@/types";

interface CfoGuidesViewProps {
  content: CfoGuidesPageContent;
}

/**
 * CFO Guides interactive view.
 *
 * Coordinates modal drawer opening for reading and downloading any playbook in the library.
 */
export function CfoGuidesView({ content }: CfoGuidesViewProps) {
  const { hero, featured, library, newsletter, faq } = content;
  const [selectedGuide, setSelectedGuide] = useState<CfoGuideItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenFeatured = () => {
    // Open first guide or default guide for featured
    setSelectedGuide(library.guides[0]);
    setIsModalOpen(true);
  };

  const handleSelectGuide = (guide: CfoGuideItem) => {
    setSelectedGuide(guide);
    setIsModalOpen(true);
  };

  return (
    <>
      {/* 1. Hero */}
      <CfoGuidesHero hero={hero} />

      {/* 2. Featured Field Guide */}
      <FeaturedFieldGuide
        featured={featured}
        onOpenGuide={handleOpenFeatured}
      />

      {/* 3. Library Grid */}
      <GuideLibrary
        library={library}
        onSelectGuide={handleSelectGuide}
      />

      {/* 4. Newsletter */}
      <CfoNewsletter newsletter={newsletter} />

      {/* 5. FAQ */}
      <CfoFaq faq={faq} />

      {/* 6. Download Modal Drawer */}
      <GuideDownloadModal
        guide={selectedGuide}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
