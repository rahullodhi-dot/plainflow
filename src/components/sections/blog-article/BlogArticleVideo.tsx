"use client";

import { Play } from "lucide-react";
import { useCallback, useState } from "react";

import { VideoPlayerDialog } from "@/components/shared/VideoPlayerDialog";
import type { VideoLibraryItem, VideosPageContent } from "@/types";

interface BlogArticleVideoProps {
  video: VideoLibraryItem;
  label: string;
  playerLabels: VideosPageContent["player"];
}

/** Slim "watch the video" row under the short answer of a blog article. Plays in a popup. */
export function BlogArticleVideo({ video, label, playerLabels }: BlogArticleVideoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group mt-5 flex w-full cursor-pointer items-center gap-4 rounded-[1.375rem] border border-sky-soft/60 bg-white p-4 text-left shadow-sm transition-colors hover:border-brand/30 focus-visible:outline-2 focus-visible:outline-ink sm:gap-5 sm:px-6 sm:py-5"
      >
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors group-hover:bg-brand-hover"
        >
          <Play fill="currentColor" className="ml-0.5 size-4.5" />
        </span>
        <span>
          <span className="block font-mono text-xs font-semibold tracking-[0.08em] text-sky-deep uppercase">
            {label}
          </span>
          <span className="mt-1 block font-display text-base leading-snug font-semibold text-ink transition-colors group-hover:text-brand sm:text-lg">
            {video.title}
          </span>
        </span>
      </button>

      {isOpen && <VideoPlayerDialog video={video} labels={playerLabels} onClose={close} />}
    </>
  );
}
