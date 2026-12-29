import type { Metadata } from "next";

import { CfoGuidesView } from "@/components/sections/cfo-guides/CfoGuidesView";
import { cfoGuidesContent } from "@/data/cfoGuides";

export const metadata: Metadata = {
  // Search engines treat this address as the real one, whatever host served the page
  alternates: { canonical: "/cfo-guides" },
  title: cfoGuidesContent.metadata.title,
  description: cfoGuidesContent.metadata.description,
  openGraph: {
    title: cfoGuidesContent.metadata.title,
    description: cfoGuidesContent.metadata.description,
  },
};

/**
 * CFO Guides Directory Page (/cfo-guides).
 *
 * 1. Hero with the guide covers.
 * 2. One large panel per guide, where visitors can look at real pages before downloading.
 * 3. The Plainflow Dispatch newsletter subscription box.
 * 4. Straight answers FAQ accordion.
 * 5. Guide download form, opened from a guide panel.
 */
export default function CfoGuidesPage() {
  return <CfoGuidesView content={cfoGuidesContent} />;
}
