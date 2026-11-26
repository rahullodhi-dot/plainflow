import type { Metadata } from "next";

import { CfoGuidesView } from "@/components/sections/cfo-guides/CfoGuidesView";
import { cfoGuidesContent } from "@/data/cfoGuides";

export const metadata: Metadata = {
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
 * Sourced directly from CFOGuides.dc.html:
 * 1. Clean editorial Hero with dotted mask and decorative wave lines.
 * 2. Featured Field Guide spotlight card with 3D book mockup.
 * 3. The Library with topic filter chips, live search, and 3D book card grid.
 * 4. The Plainflow Dispatch newsletter subscription box.
 * 5. Straight answers FAQ accordion.
 * 6. Interactive Guide download modal popup.
 */
export default function CfoGuidesPage() {
  return <CfoGuidesView content={cfoGuidesContent} />;
}
