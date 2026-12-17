"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight, trackSpotlight } from "@/components/ui/Spotlight";
import { cn } from "@/lib/utils";
import type { CaseStudiesPageContent } from "@/types";

const arrowButtonClass =
  "flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-white text-ink " +
  "shadow-[inset_0_0_0_0.09375rem_var(--color-line-strong)] transition duration-300 " +
  "enabled:hover:-translate-y-0.5 enabled:hover:bg-ink enabled:hover:text-white " +
  "disabled:cursor-default disabled:opacity-35";

/** Two digit counter label, for example 1 becomes "01". */
function formatCount(count: number) {
  return String(count).padStart(2, "0");
}

/** Distance from the start of one card to the start of the next. */
function getCardStep(track: HTMLDivElement) {
  const [first, second] = Array.from(track.children) as HTMLElement[];
  return first && second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
}

interface CaseStudiesQuotesProps {
  testimonials: CaseStudiesPageContent["testimonials"];
}

/**
 * Customer Quote Cards section on /case-studies.
 *
 * Sourced directly from CaseStudies.dc.html (.tq / .tq-d):
 * A sideways slider with the second card in a dark style. Phones and tablets swipe;
 * desktop also gets arrow buttons, a counter, mouse dragging and a progress bar.
 */
export function CaseStudiesQuotes({ testimonials }: CaseStudiesQuotesProps) {
  const { eyebrow, title, quotes } = testimonials;
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerX: number; scrollLeft: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [slider, setSlider] = useState({
    current: 1,
    isAtStart: true,
    isAtEnd: false,
    visibleShare: 1,
    progress: 0,
  });

  // Read the slider position whenever it scrolls or changes size
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const readPosition = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const isAtEnd = track.scrollLeft >= maxScroll - 2;
      setSlider({
        // The last cards fit on screen together, so the end always counts as the last card
        current: isAtEnd ? quotes.length : Math.round(track.scrollLeft / getCardStep(track)) + 1,
        isAtStart: track.scrollLeft <= 2,
        isAtEnd,
        visibleShare: track.clientWidth / track.scrollWidth,
        progress: maxScroll > 0 ? track.scrollLeft / maxScroll : 0,
      });
    };

    track.addEventListener("scroll", readPosition, { passive: true });
    const resizeObserver = new ResizeObserver(readPosition);
    resizeObserver.observe(track);

    return () => {
      track.removeEventListener("scroll", readPosition);
      resizeObserver.disconnect();
    };
  }, [quotes.length]);

  const slideBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * getCardStep(track),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  // Mouse dragging only. Touch screens already scroll by swiping.
  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { pointerX: event.clientX, scrollLeft: event.currentTarget.scrollLeft };
    setIsDragging(true);
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    event.currentTarget.scrollLeft =
      dragRef.current.scrollLeft - (event.clientX - dragRef.current.pointerX);
  };

  const endDrag = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  return (
    <section className="bg-white pb-16 lg:pb-32 [content-visibility:auto] [contain-intrinsic-size:auto_25rem]">
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <Reveal>
          <div className="mb-6 lg:mb-10 lg:flex lg:items-end lg:justify-between lg:gap-10">
            <div>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>
              <h2 className="mt-4 lg:mt-[1.125rem] font-display text-[1.875rem] font-semibold leading-[1.16] tracking-[-0.02em] text-ink sm:text-[2.375rem] lg:text-[2.75rem] lg:leading-[1.12]">
                {title}
              </h2>
              <p className="mt-2.5 font-mono text-xs tracking-[0.08em] text-[#6B6B74] uppercase lg:hidden">
                Swipe for more →
              </p>
            </div>

            {/* Counter and arrows, desktop only */}
            <div className="hidden items-center gap-4.5 lg:flex">
              <p className="font-mono text-[0.8125rem] tracking-[0.08em] text-muted">
                <span className="font-medium text-ink">{formatCount(slider.current)}</span> /{" "}
                {formatCount(quotes.length)}
              </p>
              <button
                type="button"
                aria-label="Previous testimonials"
                disabled={slider.isAtStart}
                onClick={() => slideBy(-1)}
                className={arrowButtonClass}
              >
                <ChevronLeft aria-hidden="true" className="h-4.5 w-4.5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                disabled={slider.isAtEnd}
                onClick={() => slideBy(1)}
                className={arrowButtonClass}
              >
                <ChevronRight aria-hidden="true" className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Cards. On desktop the row runs past the right page margin to the screen edge */}
        <div
          ref={trackRef}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={cn(
            "relative -mx-5 grid auto-cols-[84%] grid-flow-col gap-3.5 overflow-x-auto scroll-px-5 px-5 pt-1.5 pb-4.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "sm:-mx-10 sm:auto-cols-[44%] sm:scroll-px-10 sm:px-10",
            "lg:mr-[-5rem] lg:ml-0 lg:auto-cols-[31.25rem] lg:scroll-px-0 lg:gap-6 lg:pr-20 lg:pb-8.5 lg:pl-0",
            isDragging ? "cursor-grabbing select-none" : "snap-x snap-mandatory lg:cursor-grab",
          )}
        >
          {quotes.map((q, idx) => {
            const isDark = idx === 1;

            return (
              <Reveal key={q.tag} delay={idx * 100} className="h-full snap-start lg:min-h-80">
                <figure
                  onPointerMove={trackSpotlight}
                  className={`group relative flex h-full flex-col justify-between gap-7 lg:gap-10 rounded-[1.25rem] lg:rounded-3xl p-[1.75rem_1.5rem_1.5rem] lg:p-[2.25rem_2.125rem_1.875rem] transition-all duration-500 hover:-translate-y-1.5 ${
                    isDark
                      ? "bg-gradient-to-br from-[#1A1A1F] to-[#0A0A0B] text-white lg:shadow-[0_2.5rem_4.375rem_-2.5rem_rgba(10,10,14,0.7)]"
                      : "bg-[#F7F7F8] text-ink shadow-[inset_0_0_0_1px_#EDEDEF] hover:shadow-[inset_0_0_0_1px_#EDEDEF,0_1.875rem_3.75rem_-2.5rem_rgba(10,10,11,0.4)]"
                  }`}
                >
                  <Spotlight isOnDark={isDark} />

                  <blockquote>
                    <span
                      aria-hidden="true"
                      className={`inline-block origin-bottom-left font-display transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:scale-110 text-[3.5rem] lg:text-[4rem] leading-[0.6] ${
                        isDark ? "text-brand-bright" : "text-brand"
                      }`}
                    >
                      “
                    </span>
                    <p
                      className={`mt-3.5 lg:mt-[1.125rem] font-display text-[1.3125rem] sm:text-lg lg:text-2xl font-medium leading-[1.38] tracking-[-0.01em] ${
                        isDark ? "text-white" : "text-ink"
                      }`}
                    >
                      {q.quote}
                    </p>
                  </blockquote>

                  <figcaption className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-[2.375rem] w-[2.375rem] lg:h-10 lg:w-10 flex-none items-center justify-center rounded-full font-mono text-xs font-semibold ${
                        isDark
                          ? "bg-[#DD2B4C]/16 text-brand-bright"
                          : "bg-[#F5E6E7] text-brand"
                      }`}
                    >
                      {q.tag}
                    </span>
                    <div>
                      <p
                        className={`font-sans text-[0.9375rem] font-semibold ${
                          isDark ? "text-white" : "text-ink"
                        }`}
                      >
                        {q.speaker}
                      </p>
                      <p
                        className={`mt-0.5 font-sans text-[0.8125rem] ${
                          isDark ? "text-white/65" : "text-[#6B6B74]"
                        }`}
                      >
                        {q.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        {/* Progress bar, desktop only */}
        <div
          aria-hidden="true"
          className="relative hidden h-0.5 overflow-hidden rounded-full bg-surface-strong lg:block"
        >
          <span
            className="absolute inset-y-0 rounded-full bg-linear-to-r from-sky-soft to-sky"
            style={{
              width: `${slider.visibleShare * 100}%`,
              left: `${slider.progress * (1 - slider.visibleShare) * 100}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
