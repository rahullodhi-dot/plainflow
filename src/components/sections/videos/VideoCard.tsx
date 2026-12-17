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

const cardBackgrounds = [
  "bg-[radial-gradient(50%_85%_at_24%_62%,rgba(221,43,76,0.62),transparent_70%),radial-gradient(45%_70%_at_100%_0%,rgba(78,159,216,0.28),transparent_70%),linear-gradient(115deg,#3A0914_0%,#1A0D2B_50%,#0A1630_100%)]",
  "bg-[radial-gradient(50%_85%_at_76%_62%,rgba(221,43,76,0.62),transparent_70%),radial-gradient(45%_70%_at_0%_0%,rgba(78,159,216,0.28),transparent_70%),linear-gradient(245deg,#3A0914_0%,#1A0D2B_50%,#0A1630_100%)]",
  "bg-[radial-gradient(55%_90%_at_50%_100%,rgba(78,159,216,0.34),transparent_70%),radial-gradient(42%_72%_at_10%_10%,rgba(221,43,76,0.56),transparent_70%),linear-gradient(155deg,#31101C_0%,#161323_52%,#081225_100%)]",
];

/** Abstract video library tile, reused for each featured talk and short. */
export function VideoCard({
  item,
  index,
  watchLabel,
  playAction,
  article,
  readArticleLabel,
  onPlay,
}: VideoCardProps) {
  const backgroundClass = cardBackgrounds[index % cardBackgrounds.length];

  return (
    <Reveal delay={Math.min(index * 60, 300)} className="h-full">
      <button
        type="button"
        onClick={() => onPlay(item)}
        aria-label={`${playAction}: ${item.title}`}
        className={`group relative block aspect-video w-full [container-type:inline-size] overflow-hidden rounded-[1.25rem] text-left text-white shadow-[0_1.875rem_3.75rem_-2.5rem_rgba(10,10,14,0.8),inset_0_0_0_1px_rgba(255,255,255,0.08)] transition-[transform,box-shadow] duration-600 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_2.5rem_4.375rem_-2.5rem_rgba(10,10,14,0.9),inset_0_0_0_1px_rgba(255,255,255,0.14)] focus-visible:outline-2 focus-visible:outline-sky ${backgroundClass}`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[10cqw_10cqw] [mask-image:linear-gradient(180deg,black,transparent_85%)]"
        />
        <span
          aria-hidden="true"
          className="absolute -top-[5%] -right-[6%] size-[28%] rotate-[14deg] rounded-[22%] bg-gradient-to-br from-sky/40 to-sky/5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)] transition-transform duration-700 ease-out-expo group-hover:scale-110"
        />
        <span
          aria-hidden="true"
          className="absolute -top-[0.25em] right-[4%] font-display text-[34cqw] leading-none font-bold tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.16)] transition-transform duration-700 ease-out-expo group-hover:translate-y-2 group-hover:scale-[1.04] group-hover:[-webkit-text-stroke-color:rgba(255,255,255,0.34)]"
        >
          {item.number}
        </span>

        <span className="relative flex h-full flex-col justify-between p-[5.5cqw_6cqw]">
          <span className="flex items-center gap-[2cqw] font-mono text-[max(0.6875rem,2.5cqw)] font-medium tracking-[0.12em] text-sky-soft uppercase">
            <span aria-hidden="true" className="h-px w-[5cqw] bg-brand-bright" />
            {item.topic}
          </span>
          <span className="flex flex-col gap-[3cqw]">
            <span className="font-display text-[max(1rem,6.4cqw)] leading-[1.15] font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
              {item.titleLead} <em className="bg-[linear-gradient(var(--color-brand-bright),var(--color-brand-bright))_0_100%/0_2px] bg-no-repeat text-brand-bright transition-[background-size] duration-600 ease-out-expo group-hover:bg-[length:100%_2px]">
                {item.titleHighlight}
              </em>
              {item.titleEnd ? ` ${item.titleEnd}` : ""}
            </span>
            <span className="flex items-center justify-between gap-3 border-t border-white/15 pt-[2.6cqw]">
              <span className="font-mono text-[max(0.625rem,2cqw)] tracking-[0.1em] text-white/75 uppercase">
                {item.kind} · {watchLabel}
              </span>
              <span className="flex size-[8cqw] min-h-[2.125rem] min-w-[2.125rem] items-center justify-center rounded-full bg-white/12 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.38)] backdrop-blur-sm transition-transform duration-500 ease-out-expo group-hover:scale-110 group-hover:bg-brand-bright">
                <Play aria-hidden="true" fill="currentColor" className="ml-0.5 size-4" />
              </span>
            </span>
          </span>
        </span>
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
