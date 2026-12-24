"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight, trackSpotlight } from "@/components/ui/Spotlight";
import type { CaseStudiesPageContent, CustomerVideoItem } from "@/types";

interface CustomerVoicesProps {
  voices: CaseStudiesPageContent["voices"];
}

/**
 * Customer Voices video testimonials section on /case-studies.
 *
 * Sourced directly from CaseStudies.dc.html (.vwrap):
 * Features a 2-column layout on desktop:
 * - Left: large featured customer video player card (480px tall)
 * - Right: 3 stacked horizontal video cards (480px total height)
 * - Video modal popup upon play click.
 */
export function CustomerVoices({ voices }: CustomerVoicesProps) {
  const { eyebrow, title, subtitle, featured, videos } = voices;
  const [activeVideo, setActiveVideo] = useState<CustomerVideoItem | null>(null);

  return (
    <section id="voices" className="bg-white pb-16 lg:pb-32 [content-visibility:auto] [contain-intrinsic-size:auto_30rem]">
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <Reveal>
          <div className="flex flex-col gap-3.5 lg:gap-4 mb-6 lg:mb-8">
            <div>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>
              <h2 className="mt-4 lg:mt-5 max-w-[45rem] font-display text-[1.875rem] font-semibold leading-[1.16] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {title}
              </h2>
            </div>
            <p className="font-sans text-base leading-[1.6] text-[#4A4A52] lg:max-w-160">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* 2-Column Side-by-Side Video Stage (.vwrap) */}
        <Reveal delay={150}>
          <div className="grid grid-cols-1 items-stretch gap-4 lg:h-[30rem] lg:grid-cols-[minmax(0,1fr)_28.75rem] lg:gap-5">
            {/* Left Column: Featured Video Card (.vf) */}
            <div className="group relative aspect-[4/3.6] sm:aspect-auto sm:h-[38.75rem] lg:h-full w-full overflow-hidden rounded-[1.375rem] lg:rounded-[1.75rem] bg-ink shadow-[0_1.875rem_3.75rem_-2.25rem_rgba(10,10,14,0.8)] lg:shadow-[0_3.125rem_6.25rem_-2.5rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
              <Image
                src={featured.poster}
                alt={featured.title}
                fill
                className="animate-slow-zoom object-cover object-[50%_30%]"
              />
              {/* Dark gradient overlay matching CaseStudies.dc.html / CaseStudiesR.dc.html */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,8,0.55)_0%,rgba(5,5,8,0)_35%,rgba(5,5,8,0)_60%,rgba(5,5,8,0.75)_100%)]"
              />

              {/* Top Heading (hidden on <640px per CaseStudiesR.dc.html) */}
              <h3 className="hidden sm:block absolute sm:left-9 sm:top-[2.125rem] lg:left-11 lg:top-10 max-w-[26.25rem] lg:max-w-[32.5rem] font-display text-[2.75rem] font-medium leading-[1.1] tracking-[-0.02em] text-white">
                {featured.title}
              </h3>

              {/* Center Play Button */}
              <button
                type="button"
                onClick={() => setActiveVideo(featured)}
                aria-label="Play featured customer video"
                className="animate-play-ring absolute top-[60%] left-1/2 flex h-[4.5rem] w-[4.5rem] sm:h-[5.25rem] sm:w-[5.25rem] lg:h-24 lg:w-24 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/16 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.3)] backdrop-blur-[10px] transition-all duration-300 group-hover:scale-[1.08] group-hover:bg-brand/85"
              >
                <Play className="h-7 w-7 lg:h-[2.125rem] lg:w-[2.125rem] translate-x-0.5 fill-current" />
              </button>

              {/* Bottom Speaker Info */}
              <div className="absolute left-5 bottom-[1.125rem] lg:left-14 lg:bottom-11 text-white">
                <p className="text-[0.9375rem] lg:text-[1.0625rem] font-semibold">{featured.speaker}</p>
                <p className="mt-1 lg:mt-1.5 font-mono text-xs tracking-[0.06em] lg:tracking-[0.08em] text-white/70 uppercase">
                  {featured.role}
                </p>
              </div>
            </div>

            {/* Right Column: 3 Stacked Horizontal Cards (.vlist) */}
            <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-1 lg:grid-rows-3 lg:gap-4">
              {videos.map((v) => (
                <div
                  key={v.id}
                  onPointerMove={trackSpotlight}
                  className="group relative flex flex-col rounded-[1.25rem] bg-white p-[0.625rem_0.625rem_1.25rem] shadow-[0_0_0_1px_#E4E4E7] transition-all duration-500 lg:grid lg:grid-cols-[9.375rem_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:gap-x-[1.125rem] lg:p-[0.625rem_1.25rem_0.625rem_0.625rem] lg:items-center lg:hover:-translate-x-1.5 lg:hover:shadow-[0_0_0_1px_#E4E4E7,0_1.875rem_3.75rem_-2.25rem_rgba(10,10,11,0.45)]"
                >
                  <Spotlight />

                  {/* Video Thumbnail */}
                  <div className="relative aspect-[16/10] w-full flex-none overflow-hidden rounded-[0.875rem] bg-ink lg:row-span-2 lg:aspect-auto lg:h-full lg:rounded-xl">
                    <Image
                      src={v.poster}
                      alt={v.title}
                      fill
                      sizes="150px"
                      loading="lazy"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveVideo(v)}
                      aria-label={`Play video: ${v.title}`}
                      className="absolute right-3 bottom-3 lg:right-2.5 lg:bottom-2.5 flex h-[2.625rem] w-[2.625rem] lg:h-[2.125rem] lg:w-[2.125rem] cursor-pointer items-center justify-center rounded-full bg-white/18 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)] backdrop-blur-md transition-all group-hover:scale-110 group-hover:bg-brand/85"
                    >
                      <Play className="h-4 w-4 lg:h-3.5 lg:w-3.5 translate-x-0.5 fill-current" />
                    </button>
                  </div>

                  {/* Video Details */}
                  <h4 className="mx-2 mt-4 font-display text-lg font-medium leading-[1.4] text-ink sm:text-base lg:mx-0 lg:mt-0 lg:self-end lg:text-base">
                    {v.title}
                  </h4>
                  <div className="mx-2 mt-[1.125rem] flex items-center gap-3 lg:mx-0 lg:mt-2 lg:self-start min-w-0">
                    <span className="flex lg:hidden h-[2.375rem] w-[2.375rem] flex-none items-center justify-center rounded-full bg-[#F5E6E7] font-mono text-xs font-semibold text-brand">
                      {v.tag}
                    </span>
                    <div className="min-w-0">
                      <p className="font-sans text-sm font-semibold text-ink">
                        {v.speaker}
                      </p>
                      <p className="truncate font-sans text-[0.8125rem] text-[#6B6B74]">
                        {v.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Video Lightbox Modal */}
        {activeVideo && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5 backdrop-blur-md sm:p-10"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-brand"
              >
                <X className="h-5 w-5" />
              </button>
              {activeVideo.videoSrc ? (
                <video
                  src={activeVideo.videoSrc}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <p className="flex h-full items-center justify-center px-8 text-center font-display text-2xl text-white">
                  Customer video coming soon.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
