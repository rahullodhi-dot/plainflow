"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { ProductShowcaseContent } from "@/types";

interface ProductShowcaseProps {
  showcase: ProductShowcaseContent;
}

/**
 * "See the product" on /product-and-solutions: six product screens with tabs.
 * Desktop has a list on the left, phones and tablets a row of pills. The page scrolls
 * past it normally; only a click on a tab changes the screen.
 */
export function ProductShowcase({ showcase }: ProductShowcaseProps) {
  const { eyebrow, title, caption, items } = showcase;

  const [activeIndex, setActiveIndex] = useState(0);

  const tabsRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement | null>(null);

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

  return (
    <section id="product" className="mt-12 bg-[#F1F7FC] lg:mt-24">
      <div className="mx-auto w-full max-w-[60rem] px-5 pt-13 pb-11 sm:px-10 lg:max-w-[90rem] lg:px-20 lg:py-[4.5rem]">
        <div className="grid grid-cols-1 items-center lg:grid-cols-[21.875rem_minmax(0,1fr)] lg:gap-16">
          {/* Left Column (Desktop) / Top Header + Pill Tabs (Mobile & Tablet) */}
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase">
              {eyebrow}
            </p>

            <h2 className="heading-section mt-3.5 text-ink [text-wrap:balance] lg:mt-4">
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
                    onClick={() => setActiveIndex(index)}
                    className={`min-h-11 flex-none cursor-pointer rounded-full px-4.5 font-sans text-note font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-deep ${isActive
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

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`relative block w-full cursor-pointer border-l-2 border-[#D3E3F1] py-3.75 pl-5.5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-deep ${isActive ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                  >
                    {/* Red line beside the open tab */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 -left-0.5 h-full w-0.5 origin-top bg-brand transition-transform duration-150 ${isActive ? "scale-y-100" : "scale-y-0"}`}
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

            <p className="mt-1.5 text-center font-sans text-label text-muted lg:mt-3.5">
              {caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
