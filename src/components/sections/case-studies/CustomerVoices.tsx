"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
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
    <section id="voices" className="bg-white py-20 sm:py-24 lg:py-28 [content-visibility:auto] [contain-intrinsic-size:auto_30rem]">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.625rem] lg:leading-[1.12]">
                {title}
              </h2>
            </div>
            <p className="max-w-[24rem] font-sans text-base leading-relaxed text-body sm:text-[1.0625rem]">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* 2-Column Side-by-Side Video Stage (.vwrap) */}
        <Reveal delay={150}>
          <div className="mt-10 grid grid-cols-1 items-stretch gap-5 lg:mt-12 lg:h-[30rem] lg:grid-cols-[minmax(0,1fr)_28.75rem]">
            {/* Left Column: Featured Video Card (.vf) */}
            <div className="group relative h-[26rem] w-full overflow-hidden rounded-[1.75rem] bg-ink shadow-2xl sm:h-[30rem] lg:h-full">
              <Image
                src={featured.poster}
                alt={featured.title}
                fill
                className="object-cover object-[50%_30%] transition-transform duration-1000 group-hover:scale-105"
              />
              {/* Dark & Red Radiance Overlays */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/60"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(60%_80%_at_78%_18%,rgba(139,0,13,0.45),transparent_70%)]"
              />

              {/* Top Heading */}
              <h3 className="absolute top-8 left-8 max-w-[28rem] font-display text-2xl font-semibold text-white sm:top-10 sm:left-10 sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]">
                {featured.title}
              </h3>

              {/* Center Play Button */}
              <button
                type="button"
                onClick={() => setActiveVideo(featured)}
                aria-label="Play featured customer video"
                className="absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-brand sm:h-22 sm:w-22"
              >
                <Play className="h-7 w-7 translate-x-0.5 fill-current" />
              </button>

              {/* Bottom Speaker Info */}
              <div className="absolute bottom-8 left-8 text-white sm:bottom-10 sm:left-10">
                <p className="text-base font-semibold sm:text-lg">{featured.speaker}</p>
                <p className="font-mono text-xs tracking-wider text-white/70 uppercase">
                  {featured.role}
                </p>
              </div>
            </div>

            {/* Right Column: 3 Stacked Horizontal Cards (.vlist) */}
            <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3">
              {videos.map((v) => (
                <div
                  key={v.id}
                  className="group flex flex-col items-center gap-4 rounded-[1.25rem] border border-sky-soft/60 bg-white p-3 shadow-sm transition-all duration-500 hover:-translate-x-1 hover:shadow-lg sm:flex-col lg:flex-row lg:pr-5"
                >
                  {/* Video Thumbnail */}
                  <div className="relative aspect-[16/10] w-full flex-none overflow-hidden rounded-xl bg-ink sm:aspect-[16/10] lg:h-full lg:w-[9.375rem]">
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
                      className="absolute right-2.5 bottom-2.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white shadow-md backdrop-blur-md transition-all group-hover:scale-110 group-hover:bg-brand"
                    >
                      <Play className="h-3 w-3 translate-x-0.5 fill-current" />
                    </button>
                  </div>

                  {/* Video Details */}
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-sm font-semibold leading-snug text-ink sm:text-[0.9375rem]">
                      {v.title}
                    </h4>
                    <div className="mt-2">
                      <p className="font-sans text-xs font-semibold text-ink">
                        {v.speaker}
                      </p>
                      <p className="truncate font-mono text-[0.6875rem] text-sky-deep">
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
              <video
                src={activeVideo.videoSrc ?? "/videos/founder-message.mp4"}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
