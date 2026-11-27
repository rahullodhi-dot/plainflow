"use client";

import Image from "next/image";
import { ArrowRight, ExternalLink, Play, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { VideoCard } from "@/components/sections/videos/VideoCard";
import type { VideoLibraryItem, VideosPageContent } from "@/types";

interface VideosPageViewProps {
  content: VideosPageContent;
}

type VideoFilter = "all" | "long" | "short";

/** Featured video, filterable library, and on-demand Google Drive player. */
export function VideosPageView({ content }: VideosPageViewProps) {
  const [filter, setFilter] = useState<VideoFilter>("all");
  const [activeVideo, setActiveVideo] = useState<VideoLibraryItem | null>(null);
  const [driveId, setDriveId] = useState("");
  const [isPortraitPlayer, setIsPortraitPlayer] = useState(false);
  const featuredVideo = content.videos[0];

  const longVideos = useMemo(
    () => content.videos.filter((video) => video.kind === "Long-form"),
    [content.videos],
  );
  const shortVideos = useMemo(
    () => content.videos.filter((video) => video.kind === "Short"),
    [content.videos],
  );
  const showLong = filter !== "short";
  const showShort = filter !== "long";
  const countLabel = content.hero.videoCountLabel
    .replace("{count}", String(content.videos.length))
    .replace("{long}", String(longVideos.length))
    .replace("{short}", String(shortVideos.length));

  useEffect(() => {
    if (!activeVideo) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  const openVideo = (video: VideoLibraryItem) => {
    const isNarrow = window.matchMedia("(max-width: 639px)").matches;
    setIsPortraitPlayer(isNarrow);
    setDriveId(isNarrow ? video.mobileDriveId : video.desktopDriveId);
    setActiveVideo(video);
  };

  const longSectionCount = content.library.longSectionCountLabel.replace(
    "{count}",
    String(longVideos.length),
  );
  const shortSectionCount = content.library.shortSectionCountLabel.replace(
    "{count}",
    String(shortVideos.length),
  );

  const filterOptions: { id: VideoFilter; label: string; count: number }[] = [
    { id: "all", label: content.library.allLabel, count: content.videos.length },
    { id: "long", label: content.library.longLabel, count: longVideos.length },
    { id: "short", label: content.library.shortLabel, count: shortVideos.length },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-night text-white">
        <div
          aria-hidden="true"
          className="animate-breathe pointer-events-none absolute -top-[18.75rem] -right-[13.75rem] size-[56.25rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.5),transparent)]"
        />
        <div
          aria-hidden="true"
          className="animate-faq-drift pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(169,203,234,0.18)_1px,transparent_1.2px)] bg-size-[26px_26px] [-webkit-mask-image:radial-gradient(60%_80%_at_20%_50%,black,transparent)] [mask-image:radial-gradient(60%_80%_at_20%_50%,black,transparent)]"
        />
        <div className="absolute inset-x-0 bottom-0 z-10 h-1.5 bg-gradient-to-r from-sky-soft to-sky" />

        <div className="relative mx-auto grid max-w-[90rem] grid-cols-1 items-center gap-9 px-5 pt-14 pb-14 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_36.25rem] lg:gap-[4.5rem] lg:px-20 lg:pt-[4.5rem] lg:pb-[5.5rem]">
          <div>
            <Eyebrow
              dashes="start"
              dashClassName="bg-sky"
              className="animate-fade-up text-sky-soft"
            >
              {content.hero.eyebrow}
            </Eyebrow>
            <h1 className="animate-fade-up mt-5 font-display text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.03em] text-white [animation-delay:100ms] sm:text-5xl lg:mt-[1.375rem] lg:text-[4.25rem] lg:leading-[1.04]">
              {content.hero.title.lead}{" "}
              <span className="text-brand-bright">{content.hero.title.highlight}</span>
            </h1>
            <p className="animate-fade-up mt-5 max-w-[32.5rem] text-base leading-relaxed text-white/70 [animation-delay:200ms] sm:text-lg sm:leading-[1.6]">
              {content.hero.description}
            </p>
            <div className="animate-fade-up mt-7 flex flex-wrap items-center gap-5 [animation-delay:300ms] lg:gap-6">
              <button
                type="button"
                onClick={() => openVideo(featuredVideo)}
                className="group inline-flex h-13 items-center gap-2.5 rounded-xl bg-brand px-6 font-sans text-base font-semibold text-white shadow-[0_0.875rem_1.875rem_-0.875rem_rgba(139,0,13,0.9)] transition-[transform,background-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-sky"
              >
                {content.hero.watchLabel}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                />
              </button>
              <span className="font-mono text-xs tracking-[0.08em] text-white/60 uppercase">
                {countLabel}
              </span>
            </div>
          </div>

          <Reveal delay={350} immediate className="w-full">
            <button
              type="button"
              onClick={() => openVideo(featuredVideo)}
              aria-label={`${content.hero.playAction}: ${featuredVideo.title}`}
              className="group relative block aspect-video w-full [container-type:inline-size] overflow-hidden rounded-[1.5rem] bg-surface text-left shadow-[0_3.125rem_5.625rem_-1.875rem_rgba(0,0,0,0.7),0_0_0_1px_rgba(169,203,234,0.7),0_0_5.625rem_rgba(169,203,234,0.22)] transition-transform duration-700 ease-out-expo hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-sky"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(50%_85%_at_24%_62%,rgba(221,43,76,0.62),transparent_70%),radial-gradient(45%_70%_at_100%_0%,rgba(78,159,216,0.3),transparent_70%),linear-gradient(115deg,#3A0914_0%,#1A0D2B_50%,#0A1630_100%)] transition-transform duration-900 ease-out-expo group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[9cqw_9cqw] [mask-image:linear-gradient(90deg,black_40%,transparent_90%)]"
              />
              <svg
                viewBox="0 0 160 90"
                preserveAspectRatio="xMinYMid slice"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full text-sky-soft/70 [mask-image:linear-gradient(90deg,black_40%,transparent_75%)]"
              >
                <path
                  d="M0 62 C34 38 58 92 104 58 S140 40 160 50 M0 70 C40 52 66 96 112 66 S146 52 160 60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.35"
                />
                <g className="fill-sky">
                  <circle cx="19.5" cy="55.6" r="1.2" />
                  <circle cx="47.5" cy="63.8" r="1.2" />
                  <circle cx="78.8" cy="69.2" r="1.2" />
                </g>
              </svg>
              <span className="absolute left-[9.2%] top-[67.3%] size-[8.6%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand/60 motion-safe:animate-pulse-live" />
              <span className="absolute left-[9.2%] top-[67.3%] size-[8.6%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand/60 animate-video-ring [animation-delay:1.3s] motion-reduce:animate-none" />

              <span className="absolute inset-y-0 left-0 flex w-[58%] flex-col justify-start gap-[2.6cqw] px-[6.5cqw] pt-[5.5cqw] pb-[16cqw]">
                <span className="flex items-center gap-[2.4cqw] font-mono text-[max(0.6875rem,2.3cqw)] font-semibold tracking-[0.2em] text-sky-deep uppercase">
                  <span aria-hidden="true" className="h-0.5 w-[6cqw] bg-sky" />
                  {content.hero.featuredLabel}
                </span>
                <span className="font-display text-[max(1.1875rem,5.6cqw)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
                  {featuredVideo.titleLead}{" "}
                  <span className="text-brand">{featuredVideo.titleHighlight}</span>
                  {featuredVideo.titleEnd ? ` ${featuredVideo.titleEnd}` : ""}
                </span>
                <span className="inline-flex items-center gap-[2.4cqw]">
                  <span className="flex size-[8.2cqw] min-h-10 min-w-10 items-center justify-center rounded-full bg-brand text-white shadow-[0_1cqw_2.4cqw_rgba(139,0,13,0.35)] transition-colors duration-300 group-hover:bg-brand-bright">
                    <Play aria-hidden="true" fill="currentColor" className="ml-0.5 size-4" />
                  </span>
                  <span className="inline-flex min-h-8 items-center rounded-full bg-white/55 px-[3cqw] font-sans text-[max(0.6875rem,2.2cqw)] font-semibold tracking-[0.16em] text-sky-deep uppercase shadow-[inset_0_0_0_1.5px_var(--color-sky)]">
                    {content.hero.watchLabel}
                  </span>
                </span>
              </span>

              <span className="absolute bottom-[5cqw] left-[6.5cqw] flex items-center gap-[2.2cqw] text-left">
                <span aria-hidden="true" className="h-[6.6cqw] min-h-1.5 w-[0.7cqw] min-w-[3px] rounded-sm bg-sky" />
                <span>
                  <span className="block font-display text-[max(0.75rem,2.8cqw)] leading-tight font-bold text-ink">
                    {content.hero.founderName}
                  </span>
                  <span className="mt-0.5 block font-sans text-[max(0.6875rem,2.2cqw)] leading-tight text-sky-deep">
                    {content.hero.founderRole}
                  </span>
                </span>
              </span>
            </button>
          </Reveal>
        </div>
      </section>

      <section id="library" className="bg-white pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-20 lg:pb-[6.5rem]">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
            <div>
              <Eyebrow dashes="start">{content.library.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-[1.875rem] leading-[1.12] font-semibold tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]">
                {content.library.title}
              </h2>
            </div>
            <div role="group" aria-label={content.library.filterLabel} className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  aria-pressed={filter === option.id}
                  className={`inline-flex h-11 items-center rounded-full px-4.5 text-[0.9375rem] font-medium shadow-[inset_0_0_0_1px_var(--color-sky-soft)] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-brand ${
                    filter === option.id
                      ? "bg-brand text-white shadow-none"
                      : "bg-[#F3F7FC] text-ink hover:bg-surface"
                  }`}
                >
                  {option.label}
                  <span
                    className={`ml-2 font-mono text-xs ${
                      filter === option.id ? "text-white" : "text-sky-deep"
                    }`}
                  >
                    {String(option.count).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 space-y-12 sm:mt-11 sm:space-y-14">
            {showLong && (
              <div>
                <div className="mb-5 flex items-center gap-3.5 font-mono text-[0.8125rem] font-medium tracking-[0.1em] text-sky-deep uppercase sm:mb-6">
                  <h3 className="font-display text-[1.375rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.625rem]">
                    {content.library.longSectionTitle}
                  </h3>
                  <span>{longSectionCount}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-sky-soft/60" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">
                  {longVideos.map((video, index) => (
                    <VideoCard
                      key={video.id}
                      item={video}
                      index={index}
                      watchLabel={content.library.watchCardLabel}
                      playAction={content.hero.playAction}
                      onPlay={openVideo}
                    />
                  ))}
                </div>
              </div>
            )}

            {showShort && (
              <div>
                <div className="mb-5 flex items-center gap-3.5 font-mono text-[0.8125rem] font-medium tracking-[0.1em] text-sky-deep uppercase sm:mb-6">
                  <h3 className="font-display text-[1.375rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.625rem]">
                    {content.library.shortSectionTitle}
                  </h3>
                  <span>{shortSectionCount}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-sky-soft/60" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">
                  {shortVideos.map((video, index) => (
                    <VideoCard
                      key={video.id}
                      item={video}
                      index={index}
                      watchLabel={content.library.watchCardLabel}
                      playAction={content.hero.playAction}
                      onPlay={openVideo}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 sm:pb-20 lg:px-20 lg:pb-[6.5rem]">
        <Reveal className="relative mx-auto flex max-w-[80rem] flex-col items-start justify-between gap-8 overflow-hidden rounded-[2rem] bg-night px-7 py-9 text-white shadow-[0_2.5rem_5rem_-2.75rem_rgba(10,10,14,0.75)] sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:gap-12 lg:px-16 lg:py-16">
          <Image
            src={content.cta.backgroundImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 1280px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(60%_120%_at_100%_0%,rgba(139,0,13,0.55),transparent_70%),linear-gradient(180deg,rgba(8,8,12,0.72),rgba(5,5,8,0.86))]"
          />
          <div className="relative max-w-[45rem]">
            <h2 className="font-display text-[1.875rem] leading-[1.12] font-semibold tracking-[-0.025em] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.1]">
              {content.cta.title.lead}{" "}
              <span className="text-brand-bright">{content.cta.title.highlight}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-[1.0625rem]">
              {content.cta.description}
            </p>
          </div>
          <ButtonLink
            href={content.cta.buttonHref}
            variant="primary"
            size="md"
            className="relative flex-none rounded-[0.875rem]"
            withArrow
          >
            {content.cta.buttonLabel}
          </ButtonLink>
        </Reveal>
      </section>

      {activeVideo && typeof document !== "undefined"
        ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-6"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label={content.player.closeLabel}
              className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white sm:top-6 sm:right-6"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
            <div
              onClick={(event) => event.stopPropagation()}
              className={`flex max-h-full max-w-full flex-col gap-3.5 ${
                isPortraitPlayer
                  ? "w-[min(92vw,calc(72vh*4/5))]"
                  : "w-[min(68.75rem,92vw,calc(76vh*16/9))]"
              }`}
            >
              <iframe
                src={`https://drive.google.com/file/d/${driveId}/preview`}
                title={activeVideo.title}
                allow="autoplay"
                allowFullScreen
                className={`w-full rounded-[1.125rem] bg-black ${
                  isPortraitPlayer ? "aspect-[4/5]" : "aspect-video"
                }`}
              />
              <div className="flex flex-wrap items-center justify-between gap-3 text-white">
                <p className="font-display text-lg leading-snug font-semibold">
                  {activeVideo.title}
                </p>
                <a
                  href={`https://drive.google.com/file/d/${driveId}/view`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-none items-center gap-1.5 text-sm font-medium text-sky-soft transition-colors hover:text-white"
                >
                  {content.player.openInDriveLabel}
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )
        : null}
    </>
  );
}
