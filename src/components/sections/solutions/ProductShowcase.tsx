"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { ProductShowcaseContent } from "@/types";

interface ProductShowcaseProps {
  showcase: ProductShowcaseContent;
}

/**
 * Interactive "See the product" 6-screen showcase on /product-and-solutions.
 *
 * Mirrors the #product / #sw-track section from Solutions.dc.html & SolutionsR.dc.html:
 * - On desktop, a vertical scroll-pinned sequence steps through 6 product views with a
 *   live progress line on the active tab, while clicking any tab jumps to that view.
 * - On phone and tablet, horizontal pill tabs sit above the screen stage with the active
 *   description below, also scroll-pinned when viewport height permits.
 * - Respects prefers-reduced-motion by disabling scroll pinning and letting clicks switch directly.
 */
export function ProductShowcase({ showcase }: ProductShowcaseProps) {
  const { eyebrow, title, caption, items } = showcase;
  const count = items.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinned, setIsPinned] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement | null>(null);
  const activeIndexRef = useRef(0);
  const rafRef = useRef(0);

  // Determine whether scroll pinning should be active based on viewport size & reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePinning = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const minHeight = vw >= 1024 ? 520 : 600;
      setIsPinned(!mediaQuery.matches && vh >= minHeight && vh <= 1500);
    };

    updatePinning();
    window.addEventListener("resize", updatePinning);
    mediaQuery.addEventListener("change", updatePinning);

    return () => {
      window.removeEventListener("resize", updatePinning);
      mediaQuery.removeEventListener("change", updatePinning);
    };
  }, []);

  // Sync active tab and vertical progress bar with scroll position when pinned
  const syncFromScroll = useCallback(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    if (!track || !frame || !isPinned) return;

    const frameRect = frame.getBoundingClientRect();
    const trackRect = track.getBoundingClientRect();
    const span = trackRect.height - frameRect.height;
    if (span < 10) return;

    const progress =
      Math.max(0, Math.min(0.9999, (frameRect.top - trackRect.top) / span)) * count;
    const nextIndex = Math.floor(progress);
    const localProgress = progress - nextIndex;

    track.style.setProperty("--sw-p", localProgress.toFixed(3));

    if (activeIndexRef.current !== nextIndex) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  }, [count, isPinned]);

  useEffect(() => {
    if (!isPinned) {
      trackRef.current?.style.setProperty("--sw-p", "1");
      return;
    }

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        syncFromScroll();
      });
    };

    syncFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [isPinned, syncFromScroll]);

  // Center the active horizontal pill tab on mobile/tablet
  useEffect(() => {
    const container = tabsRef.current;
    const activeButton = activeTabRef.current;
    if (!container || !activeButton) return;

    const buttonRect = activeButton.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const targetLeft =
      container.scrollLeft +
      buttonRect.left -
      containerRect.left -
      (containerRect.width - buttonRect.width) / 2;

    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, [activeIndex]);

  const handleSelect = (index: number) => {
    const track = trackRef.current;
    const frame = frameRef.current;

    if (!isPinned || !track || !frame) {
      activeIndexRef.current = index;
      setActiveIndex(index);
      return;
    }

    const trackRect = track.getBoundingClientRect();
    const frameRect = frame.getBoundingClientRect();
    const span = trackRect.height - frameRect.height;
    const stickyTop = Number.parseFloat(window.getComputedStyle(frame).top) || 0;
    const deltaY = trackRect.top - stickyTop + (span * (index + 0.5)) / count;

    window.scrollBy({ top: deltaY, behavior: "smooth" });
  };

  return (
    <section id="product" className="mt-12 bg-[#F1F7FC] lg:mt-24">
      <div
        ref={trackRef}
        className={
          isPinned
            ? "h-[400dvh] lg:h-[430dvh]"
            : ""
        }
      >
        <div
          ref={frameRef}
          className={
            isPinned
              ? "sticky top-16 flex h-[calc(100dvh-4rem)] items-center overflow-hidden sm:top-18 sm:h-[calc(100dvh-4.5rem)] lg:top-0 lg:h-dvh lg:justify-center"
              : "overflow-hidden"
          }
        >
          <div
            className={
              isPinned
                ? "mx-auto w-full max-w-[60rem] px-5 py-4 sm:px-10 lg:max-w-[90rem] lg:px-20 lg:py-6"
                : "mx-auto w-full max-w-[60rem] px-5 pt-13 pb-11 sm:px-10 lg:max-w-[90rem] lg:px-20 lg:py-[4.5rem]"
            }
          >
            <div className="grid grid-cols-1 items-center lg:grid-cols-[21.875rem_minmax(0,1fr)] lg:gap-16">
              {/* Left Column (Desktop) / Top Header + Pill Tabs (Mobile & Tablet) */}
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
                  {eyebrow}
                </p>

                <h2 className="mt-3.5 font-display text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.02em] text-ink [text-wrap:balance] sm:text-4xl lg:mt-4 lg:text-[2.75rem]">
                  {title}
                </h2>

                {/* Mobile & Tablet Horizontal Pill Tabs */}
                <div
                  ref={tabsRef}
                  className="-mx-5 mt-5.5 flex gap-2 overflow-x-auto px-5 pt-0.5 pb-1.5 scrollbar-none sm:-mx-10 sm:px-10 lg:hidden"
                >
                  {items.map((item, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={item.id}
                        ref={isActive ? activeTabRef : null}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleSelect(index)}
                        className={`min-h-11 flex-none cursor-pointer rounded-full px-4.5 font-sans text-[0.9375rem] font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-deep ${isActive
                          ? "bg-brand text-white"
                          : "bg-white text-muted shadow-[inset_0_0_0_0.0625rem_#CFE2F3] hover:text-ink"
                          }`}
                      >
                        {item.title}
                      </button>
                    );
                  })}
                </div>

                {/* Desktop Vertical Interactive List */}
                <div className="mt-7 hidden lg:block">
                  {items.map((item, index) => {
                    const isActive = index === activeIndex;
                    const isDone = isPinned && index < activeIndex;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleSelect(index)}
                        className={`relative block w-full cursor-pointer border-l-2 border-[#D3E3F1] py-3.75 pl-5.5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-deep ${isActive ? "text-ink" : "text-muted hover:text-ink"
                          }`}
                      >
                        {/* Active / Completed Red Progress Line */}
                        <span
                          aria-hidden="true"
                          className={`absolute top-0 -left-0.5 h-full w-0.5 origin-top bg-brand transition-transform duration-150 ${isDone
                            ? "scale-y-100"
                            : isActive
                              ? "scale-y-[var(--sw-p,1)]"
                              : "scale-y-0"
                            }`}
                        />

                        <span className="block font-display text-xl font-semibold leading-[1.25]">
                          {item.title}
                        </span>

                        <span
                          className={`grid transition-[grid-template-rows,opacity] duration-450 ease-out-expo ${isActive
                            ? "mt-1.5 grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                            }`}
                        >
                          <span className="overflow-hidden font-sans text-base leading-[1.55] text-[#52525B]">
                            {item.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Stacked Product Screen Mockups */}
              <div>
                <div className="relative mt-5.5 aspect-[1300/838] w-full lg:mt-0">
                  {items.map((item, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <Image
                        key={item.id}
                        src={item.image}
                        alt={item.imageAlt}
                        width={1300}
                        height={838}
                        sizes="(min-width: 1024px) 54rem, (min-width: 640px) 55rem, 100vw"
                        className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_2.125rem_1.75rem_rgba(16,30,54,0.24)] transition-[opacity,transform] duration-500 ease-out-expo ${isActive
                          ? "translate-y-0 scale-100 opacity-100"
                          : "pointer-events-none translate-y-2.5 scale-[0.985] opacity-0"
                          }`}
                      />
                    );
                  })}
                </div>

                {/* Mobile & Tablet Active Description */}
                <p className="mt-4.5 min-h-[3.25rem] text-center font-sans text-base leading-[1.6] text-body lg:hidden">
                  {items[activeIndex]?.description}
                </p>

                <p className="mt-1.5 text-center font-sans text-[0.8125rem] text-muted lg:mt-3.5">
                  {caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
