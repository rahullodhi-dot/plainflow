import type { Metadata } from "next";

import { FounderProfile } from "@/components/sections/founder/FounderProfile";
import { FounderVideo } from "@/components/shared/FounderVideo";
import { founderPageHref, founderProfileContent } from "@/data/founder";

export const metadata: Metadata = {
  // Search engines treat this address as the real one, whatever host served the page
  alternates: { canonical: founderPageHref },
  title: founderProfileContent.metadata.title,
  description: founderProfileContent.metadata.description,
  openGraph: {
    title: founderProfileContent.metadata.title,
    description: founderProfileContent.metadata.description,
    images: [founderProfileContent.photo.src],
  },
};

/**
 * Founder page (/about/naveen-agnihotri).
 * Every mention of Naveen across the site links here: the homepage video, the About page
 * story and team, and blog bylines. Profile and bio first, then his talk.
 */
export default function FounderPage() {
  return (
    <>
      <FounderProfile content={founderProfileContent} />
      {/* He is already the subject of this page, so his name in the video does not link back here */}
      <FounderVideo linkFounder={false} />
    </>
  );
}
