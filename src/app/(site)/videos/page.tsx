import type { Metadata } from "next";

import { VideosPageView } from "@/components/sections/videos/VideosPageView";
import { videosPageContent } from "@/data/videos";
import { articleLinksByVideoId } from "@/lib/blog";

export const metadata: Metadata = {
  title: videosPageContent.metadata.title,
  description: videosPageContent.metadata.description,
};

/** Video library page at /videos. */
export default function VideosPage() {
  return <VideosPageView content={videosPageContent} articleLinks={articleLinksByVideoId} />;
}
