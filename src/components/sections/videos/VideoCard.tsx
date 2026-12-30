import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import type { VideoArticleLink, VideoLibraryItem } from "@/types";

interface VideoCardProps {
  item: VideoLibraryItem;
  index: number;
  watchLabel: string;
  playAction: string;
  /** Blog article on the same topic, linked under the tile. */
  article?: VideoArticleLink;
  readArticleLabel: string;
  onPlay: (item: VideoLibraryItem) => void;
}

/** Video library tile with its own cover. Used for explainers and quick takes. */
export function VideoCard({
  item,
  index,
  watchLabel,
  playAction,
  article,
  readArticleLabel,
  onPlay,
}: VideoCardProps) {
  return (
    <Reveal delay={Math.min(index * 60, 300)} className="h-full">
      <button
        type="button"
        onClick={() => onPlay(item)}
        aria-label={`${playAction}: ${item.title}`}
        className="group relative block aspect-video w-full [container-type:inline-size] overflow-hidden rounded-[1.25rem] bg-ink text-left text-white shadow-[0_1.875rem_3.75rem_-2.5rem_rgba(10,10,14,0.8),inset_0_0_0_1px_rgba(255,255,255,0.08)] transition-[transform,box-shadow] duration-600 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_2.5rem_4.375rem_-2.5rem_rgba(10,10,14,0.9),inset_0_0_0_1px_rgba(255,255,255,0.14)] focus-visible:outline-2 focus-visible:outline-sky"
      >
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {item.titleInImage ? (
          // The artwork carries the title, so only the video type is added, level with its play icon
          <span className="absolute bottom-[17.1%] left-[5.6%] translate-y-1/2 font-mono text-xs tracking-[0.1em] text-white/75 uppercase">
            {item.kind} · {watchLabel}
          </span>
        ) : (
          <>
            {/* Darkens the photo towards the left and bottom, where the title sits */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,8,0.8)_0%,rgba(5,5,8,0.6)_60%,rgba(5,5,8,0.25)_100%),linear-gradient(0deg,rgba(5,5,8,0.8)_0%,rgba(5,5,8,0)_70%)]"
            />

            <span className="relative flex h-full flex-col justify-between p-[5.5cqw_6cqw]">
              <span className="flex items-center gap-[2cqw] font-mono text-xs font-medium tracking-[0.12em] text-sky-soft uppercase">
                <span aria-hidden="true" className="h-px w-[5cqw] bg-brand-bright" />
                {item.topic}
              </span>
              <span className="flex flex-col gap-[3cqw]">
                <span className="font-display text-[max(1rem,6.4cqw)] leading-[1.15] font-medium tracking-[-0.02em] text-white [text-wrap:balance]">
                  {item.titleLead} <span className="text-brand-bright">
                    {item.titleHighlight}
                  </span>
                  {item.titleEnd ? ` ${item.titleEnd}` : ""}
                </span>
                <span className="flex items-center justify-between gap-3 border-t border-white/15 pt-[2.6cqw]">
                  <span className="font-mono text-xs tracking-[0.1em] text-white/75 uppercase">
                    {item.kind} · {watchLabel}
                  </span>
                  <span className="flex size-[8cqw] min-h-[2.125rem] min-w-[2.125rem] items-center justify-center rounded-full bg-white/12 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.38)] backdrop-blur-sm transition-transform duration-500 ease-out-expo group-hover:scale-110 group-hover:bg-brand-bright">
                    <Play aria-hidden="true" fill="currentColor" className="ml-0.5 size-4" />
                  </span>
                </span>
              </span>
            </span>
          </>
        )}
      </button>
      {article && (
        <Link
          href={article.href}
          aria-label={`${readArticleLabel}: ${article.title}`}
          className="group/link mt-3 inline-flex items-center gap-1.5 px-1 py-1 text-sm font-semibold text-brand transition-colors hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-brand"
        >
          {readArticleLabel}
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 transition-transform group-hover/link:translate-x-0.5"
          />
        </Link>
      )}
    </Reveal>
  );
}
