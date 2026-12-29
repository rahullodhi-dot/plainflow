"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState, type ReactNode } from "react";

import type { FounderVideoContent } from "@/types";

interface FounderVideoPlayerProps {
  video: FounderVideoContent["video"];
  founder: FounderVideoContent["founder"];
  /** Where the "Book 30 minutes" button goes. */
  bookHref: string;
  /** Link the founder's name and photo to his page. Off on that page itself. */
  linkFounder?: boolean;
}

/**
 * Interactive video card for the founder message.
 *
 * Handles video playback, play/pause controls, spinning glowing border ring,
 * and mouse-driven parallax for floating background panes.
 *
 * Performance note: mouse parallax updates floating panes directly via refs
 * to prevent React re-renders during pointer movement.
 *
 * Used inside FounderVideo.tsx on the homepage.
 */
export function FounderVideoPlayer({ video, founder, bookHref, linkFounder = true }: FounderVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const leftPaneRef = useRef<HTMLDivElement>(null);
  const rightPaneRef = useRef<HTMLDivElement>(null);

  const handlePlay = useCallback(() => {
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Browser autoplay restriction or abort handling
      });
    }
  }, []);

  // Update floating pane transforms directly without triggering React re-renders
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    if (leftPaneRef.current) {
      leftPaneRef.current.style.transform = `translate(${x * -20}px, ${y * -10}px) rotate(-8deg)`;
    }
    if (rightPaneRef.current) {
      rightPaneRef.current.style.transform = `translate(${x * 24}px, ${y * 12}px) rotate(8deg)`;
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (leftPaneRef.current) {
      leftPaneRef.current.style.transform = "translate(0px, 0px) rotate(-8deg)";
    }
    if (rightPaneRef.current) {
      rightPaneRef.current.style.transform = "translate(0px, 0px) rotate(8deg)";
    }
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto mt-7 w-full max-w-[60rem] lg:mt-11"
    >
      {/* Floating decorative glass panes (desktop only) */}
      <div
        ref={leftPaneRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-24 hidden h-[10.8125rem] w-[9.375rem] -rotate-8 opacity-45 transition-transform duration-300 ease-out will-change-transform lg:block"
        style={{ transform: "translate(0px, 0px) rotate(-8deg)" }}
      >
        <Image
          src="/images/founder-pane-left.webp"
          alt=""
          width={150}
          height={173}
          className="h-full w-full object-contain"
        />
      </div>

      <div
        ref={rightPaneRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-24 hidden h-[12.8125rem] w-[8.125rem] rotate-8 opacity-45 transition-transform duration-300 ease-out will-change-transform lg:block"
        style={{ transform: "translate(0px, 0px) rotate(8deg)" }}
      >
        <Image
          src="/images/founder-pane-right.webp"
          alt=""
          width={130}
          height={205}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Outer card frame with spinning glowing border */}
      <div className="group relative rounded-[1.375rem] p-1 shadow-2xl transition-transform duration-500 hover:-translate-y-1 sm:rounded-[1.875rem] sm:p-1.5">
        {/* Spinning conic gradient border glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 z-0 overflow-hidden rounded-[1.5rem] opacity-75 blur-xs sm:rounded-[2rem]"
        >
          <div
            className="animate-spin-slow absolute top-1/2 left-1/2 -mt-[50rem] -ml-[50rem] h-[100rem] w-[100rem] will-change-transform"
            style={{
              background:
                "conic-gradient(from 0deg, var(--color-brand) 0deg, transparent 70deg, transparent 180deg, var(--color-brand-bright) 250deg, transparent 320deg, var(--color-brand) 360deg)",
            }}
          />
        </div>

        {/* Video inner container: a dark frame so the card matches the red and black theme */}
        <div className="relative z-10 overflow-hidden rounded-[1.125rem] bg-ink p-1.5 ring-1 ring-brand/40 sm:rounded-[1.625rem] sm:p-2">
          <div className="relative aspect-video w-full overflow-hidden rounded-[0.875rem] bg-ink sm:rounded-[1.25rem]">
            <video
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              // The 9 MB file downloads only once the visitor presses play; the poster covers it until then.
              preload="none"
              playsInline
              controls={isPlaying}
              onPlay={() => setIsPlaying(true)}
              onPause={() => {
                if (videoRef.current?.ended) setIsPlaying(false);
              }}
              onEnded={() => setIsPlaying(false)}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Custom interactive poster & play overlay */}
            {!isPlaying && (
              <button
                type="button"
                onClick={handlePlay}
                aria-label={video.ariaLabel}
                className="group/btn absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-black/20 transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-white"
              >
                {/* Center play icon badge */}
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-xl transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:bg-white sm:h-20 sm:w-20">
                  <svg
                    viewBox="0 0 26 26"
                    fill="none"
                    aria-hidden="true"
                    className="ml-1 h-7 w-7 text-brand sm:h-9 sm:w-9"
                  >
                    <path d="M9 5.5v15l12-7.5z" fill="currentColor" />
                  </svg>
                </div>

                {/* Duration chip */}
                <span className="mt-3.5 rounded-full bg-ink/75 px-3 py-1 font-mono text-xs font-medium text-white/90 backdrop-blur-md">
                  {video.durationLabel}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Title of the talk, founder and actions. On phones and tablets they sit together in one white card. */}
      <div
        className={
          "mt-5 rounded-[1.25rem] bg-white p-4.5 text-left shadow-[0_0_0_1px_#E7E7EA,0_1.25rem_2.5rem_-1.75rem_rgba(10,10,14,0.45)] " +
          "lg:mt-0 lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none"
        }
      >
        <p className="flex items-start gap-2.5 text-left text-sm leading-[1.45] text-body lg:mt-5 lg:items-center">
          <span aria-hidden="true" className="relative mt-1.5 flex size-2 flex-none lg:mt-0">
            <span className="animate-pulse-live absolute inline-flex size-full rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          {video.title}
        </p>

        {/* Founder info and actions below the title */}
        <div className="mt-4 flex flex-col gap-4 border-t border-line pt-4 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:mt-3.5 lg:border-t-0 lg:pt-0">
          {/* The name and photo lead to the founder's page, except on that page */}
          <FounderIdentity href={linkFounder ? founder.profileHref : undefined}>
            <div className="relative h-11 w-11 flex-none overflow-hidden rounded-full ring-2 ring-brand shadow-sm ring-offset-2 ring-offset-white">
              <Image
                src={founder.avatar}
                alt={founder.name}
                width={44}
                height={44}
                className="h-full w-full object-cover object-[50%_20%]"
              />
            </div>
            <div>
              <p className="text-ink font-sans text-base font-semibold leading-snug transition-colors group-hover:text-brand">
                {founder.name}
              </p>
              <p className="text-muted text-sm leading-none mt-0.5">
                {founder.role}
              </p>
            </div>
          </FounderIdentity>

          {/* Phones: two full width buttons. Tablet and desktop: a text link and a pill. */}
          <div className="grid gap-2.5 text-sm sm:flex sm:flex-wrap sm:items-center sm:gap-5.5">
            <button
              type="button"
              onClick={handlePlay}
              className={
                "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold text-brand shadow-[inset_0_0_0_0.09375rem_rgba(139,0,13,0.3)] transition-colors hover:text-brand-hover " +
                "sm:min-h-0 sm:rounded-none sm:shadow-none"
              }
            >
              {founder.watchAction}
              <span aria-hidden="true">→</span>
            </button>
            <Link
              href={bookHref}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-4.5 py-2 text-center font-semibold text-white shadow-[0_0.75rem_1.5rem_-0.75rem_rgba(139,0,13,0.7)] transition-colors hover:bg-brand-hover sm:min-h-10 sm:shadow-none"
            >
              {founder.bookLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Wraps the founder's photo and name: a link when there is somewhere to go, else a plain row. */
function FounderIdentity({ href, children }: { href?: string; children: ReactNode }) {
  const className = "group flex items-center gap-3.5";
  if (!href) return <div className={className}>{children}</div>;
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
