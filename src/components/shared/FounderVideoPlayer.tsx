"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState, type ReactNode } from "react";

import type { FounderVideoContent } from "@/types";

interface FounderVideoPlayerProps {
  video: FounderVideoContent["video"];
  founder: FounderVideoContent["founder"];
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
export function FounderVideoPlayer({ video, founder }: FounderVideoPlayerProps) {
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
// The play icon is part of the poster image, so the button itself stays see-through
                className="absolute inset-0 cursor-pointer transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              />
            )}
          </div>
        </div>
      </div>

      {/* Founder and the watch link. On phones and tablets they sit together in one white card. */}
      <div
        className={
          "mt-5 rounded-[1.25rem] bg-white p-4.5 text-left shadow-[0_0_0_1px_#E7E7EA,0_1.25rem_2.5rem_-1.75rem_rgba(10,10,14,0.45)] " +
          "lg:mt-0 lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none"
        }
      >
                <div className="flex flex-col gap-4 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:mt-4">
          {/* The name and photo lead to the founder's page */}
          <FounderIdentity href={founder.profileHref}>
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

          {/* Full width button on phones, a text link from tablet up */}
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
          </div>
        </div>
      </div>
    </div>
  );
}

/** Links the founder's photo and name to the founder page. */
function FounderIdentity({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group flex items-center gap-3.5">
      {children}
    </Link>
  );
}
