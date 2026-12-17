"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";
import type { VideoArticleLink, VideoLibraryItem, VideosPageContent } from "@/types";

interface VideoPlayerDialogProps {
  video: VideoLibraryItem;
  labels: VideosPageContent["player"];
  /** Blog article on the same topic, linked under the video. */
  article?: VideoArticleLink;
  onClose: () => void;
}

/**
 * Full screen popup that plays a talk from Google Drive.
 * Used on the Videos page and by the video card in blog articles.
 * Render it only after a click: it reads the screen size once, when it opens.
 */
export function VideoPlayerDialog({ video, labels, article, onClose }: VideoPlayerDialogProps) {
  // Phones get the portrait cut of the video
  const [isPortrait] = useState(() => window.matchMedia("(max-width: 639px)").matches);
  const driveId = isPortrait ? video.mobileDriveId : video.desktopDriveId;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={labels.closeLabel}
        className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white sm:top-6 sm:right-6"
      >
        <X aria-hidden="true" className="size-5" />
      </button>
      <div
        onClick={(event) => event.stopPropagation()}
        className={cn(
          "flex max-h-full max-w-full flex-col gap-3.5",
          isPortrait ? "w-[min(92vw,calc(72vh*4/5))]" : "w-[min(68.75rem,92vw,calc(76vh*16/9))]",
        )}
      >
        <iframe
          src={`https://drive.google.com/file/d/${driveId}/preview`}
          title={video.title}
          allow="autoplay"
          allowFullScreen
          className={cn(
            "w-full rounded-[1.125rem] bg-black",
            isPortrait ? "aspect-[4/5]" : "aspect-video",
          )}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 text-white">
          <p className="font-display text-lg leading-snug font-semibold">{video.title}</p>
          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-sky-soft">
            {/* Close first, or the popup is still open when the visitor comes back */}
            {article && (
              <Link
                href={article.href}
                onClick={onClose}
                className="flex items-center gap-1.5 transition-colors hover:text-white"
              >
                {labels.readArticleLabel}
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            )}
            <a
              href={`https://drive.google.com/file/d/${driveId}/view`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              {labels.openInDriveLabel}
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
