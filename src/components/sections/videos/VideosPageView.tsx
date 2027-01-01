"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { VideoCard } from "@/components/sections/videos/VideoCard";
import { VideoPlayerDialog } from "@/components/shared/VideoPlayerDialog";
import { PageHero, PageHeroText } from "@/components/shared/PageHero";
import type { VideoArticleLink, VideoLibraryItem, VideosPageContent } from "@/types";
import { FounderNameText } from "@/components/shared/FounderNameText";
import { OpenFromAddress } from "@/components/shared/OpenFromAddress";

interface VideosPageViewProps {
  content: VideosPageContent;
  /** Blog articles on the same topic, by video id. */
  articleLinks: Record<string, VideoArticleLink>;
}

type VideoFilter = "all" | "long" | "short";

/** Featured video, filterable library, and on-demand Google Drive player. */
export function VideosPageView({ content, articleLinks }: VideosPageViewProps) {
  const [filter, setFilter] = useState<VideoFilter>("all");
  const [activeVideo, setActiveVideo] = useState<VideoLibraryItem | null>(null);
  const closePlayer = useCallback(() => setActiveVideo(null), []);
  // A menu link such as /videos?talk=L2 opens that talk
  const openTalk = useCallback(
    (talkId: string) => setActiveVideo(content.videos.find((video) => video.id === talkId) ?? null),
    [content.videos],
  );
  const featuredVideo = content.videos[0];

  const longVideos = useMemo(
    () => content.videos.filter((video) => video.kind === "Explainer"),
    [content.videos],
  );
  const shortVideos = useMemo(
    () => content.videos.filter((video) => video.kind === "Quick take"),
    [content.videos],
  );
  const showLong = filter !== "short";
  const showShort = filter !== "long";
  const countLabel = content.hero.videoCountLabel
    .replace("{count}", String(content.videos.length))
    .replace("{long}", String(longVideos.length))
    .replace("{short}", String(shortVideos.length));

  const longSectionCount = content.library.longSectionCountLabel.replace(
    "{count}",
    String(longVideos.length),
  );
  const shortSectionCount = content.library.shortSectionCountLabel.replace(
    "{count}",
    String(shortVideos.length),
  );

  // Three cards a row on desktop. When one would be left alone, the last row takes four smaller ones.
  const lastRowSize = shortVideos.length > 3 && shortVideos.length % 3 === 1 ? 4 : 0;

  const filterOptions: { id: VideoFilter; label: string; count: number }[] = [
    { id: "all", label: content.library.allLabel, count: content.videos.length },
    { id: "long", label: content.library.longLabel, count: longVideos.length },
    { id: "short", label: content.library.shortLabel, count: shortVideos.length },
  ];

  return (
    <>
      <OpenFromAddress param="talk" onOpen={openTalk} />
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={
          <>
            {content.hero.title.lead} <span className="text-brand">{content.hero.title.highlight}</span>
          </>
        }
        aside={
            <button
              type="button"
              onClick={() => setActiveVideo(featuredVideo)}
              aria-label={`${content.hero.playAction}: ${featuredVideo.title}`}
              className="group relative block aspect-video w-full overflow-hidden rounded-3xl bg-surface text-left transition-transform duration-700 ease-out-expo hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-sky"
            >
              {/* The image has a thin dark frame baked in, so it is scaled up slightly to crop it. */}
              <Image
                src={content.hero.thumbnail.src}
                alt={content.hero.thumbnail.alt}
                width={content.hero.thumbnail.width}
                height={content.hero.thumbnail.height}
                priority
                sizes="(min-width: 1024px) 36.25rem, 100vw"
                className="absolute inset-0 h-full w-full scale-[1.03] object-cover transition-transform duration-900 ease-out-expo group-hover:scale-[1.06]"
              />
            </button>
        }
      >
        <PageHeroText>{content.hero.description}</PageHeroText>
            <div className="mt-7 flex flex-wrap items-center gap-5 lg:gap-6">
              <button
                type="button"
                onClick={() => setActiveVideo(featuredVideo)}
                className="group inline-flex h-13 items-center gap-2.5 rounded-full bg-brand px-6 font-sans text-base font-semibold text-white transition-[transform,background-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-sky"
              >
                {content.hero.watchLabel}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                />
              </button>
              <span className="font-mono text-xs tracking-[0.08em] text-muted uppercase">
                {countLabel}
              </span>
            </div>
      </PageHero>

      <section id="library" className="bg-white pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-20 lg:pb-[6.5rem]">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
            <div>
              <Eyebrow dashes="start">{content.library.eyebrow}</Eyebrow>
              <h2 className="heading-section mt-4 text-ink">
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
                  className={`inline-flex h-11 items-center rounded-full px-4.5 text-note font-medium shadow-[inset_0_0_0_1px_var(--color-sky-soft)] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-brand ${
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
                <div className="mb-5 flex items-center gap-3.5 font-mono text-label font-medium tracking-[0.1em] text-sky-deep uppercase sm:mb-6">
                  <h3 className="heading-card text-ink">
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
                      article={articleLinks[video.id]}
                      readArticleLabel={content.player.readArticleLabel}
                      onPlay={setActiveVideo}
                    />
                  ))}
                </div>
              </div>
            )}

            {showShort && (
              <div>
                <div className="mb-5 flex items-center gap-3.5 font-mono text-label font-medium tracking-[0.1em] text-sky-deep uppercase sm:mb-6">
                  <h3 className="heading-card text-ink">
                    {content.library.shortSectionTitle}
                  </h3>
                  <span>{shortSectionCount}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-sky-soft/60" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:gap-7">
                  {shortVideos.map((video, index) => (
                    <div
                      key={video.id}
                      className={index < shortVideos.length - lastRowSize ? "lg:col-span-4" : "lg:col-span-3"}
                    >
                      <VideoCard
                        item={video}
                        index={index}
                        watchLabel={content.library.watchCardLabel}
                        playAction={content.hero.playAction}
                        article={articleLinks[video.id]}
                        readArticleLabel={content.player.readArticleLabel}
                        onPlay={setActiveVideo}
                      />
                    </div>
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
            <h2 className="heading-section">
              {content.cta.title.lead}{" "}
              <span className="text-brand-bright">{content.cta.title.highlight}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-[1.0625rem]">
              <FounderNameText text={content.cta.description} />
            </p>
          </div>
          <div className="relative flex flex-none flex-wrap gap-4">
            <ButtonLink href={content.cta.buttonHref} variant="primary" size="md" shape="pill" withArrow>
              {content.cta.buttonLabel}
            </ButtonLink>
            <ButtonLink
              href={content.cta.secondaryCta.href}
              variant="secondary"
              size="md"
              shape="pill"
              className="text-white shadow-[inset_0_0_0_0.09375rem_rgba(255,255,255,0.4)] hover:text-ink hover:shadow-none"
            >
              {content.cta.secondaryCta.label}
            </ButtonLink>
          </div>
        </Reveal>
      </section>

      {activeVideo && (
        <VideoPlayerDialog
          video={activeVideo}
          labels={content.player}
          article={articleLinks[activeVideo.id]}
          onClose={closePlayer}
        />
      )}
    </>
  );
}
