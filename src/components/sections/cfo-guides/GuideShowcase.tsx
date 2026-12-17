"use client";

import { useState } from "react";
import Image from "next/image";
import { Download } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { CfoGuideItem, CfoGuidePreviewPage, CfoGuidesPageContent } from "@/types";

type ShowcaseTone = "dark" | "light";
type GuideLabels = CfoGuidesPageContent["guideLabels"];

interface GuideShowcaseProps {
  guide: CfoGuideItem;
  labels: GuideLabels;
  /** Light panels are also mirrored, with the page on the left. */
  tone: ShowcaseTone;
  onDownload: () => void;
}

/**
 * Large panel for one guide on the CFO Guides page.
 * Selecting a line in the contents list shows that real page of the PDF.
 * On phones the page sits between the description and the list.
 */
export function GuideShowcase({ guide, labels, tone, onDownload }: GuideShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const isDark = tone === "dark";

  return (
    <Reveal>
      <article
        id={guide.id}
        className={cn(
          "relative isolate grid scroll-mt-24 overflow-hidden grid-cols-1 gap-x-16 gap-y-9 rounded-[1.75rem] px-5 py-9 sm:p-12 lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:p-16",
          isDark
            ? "bg-night text-white lg:grid-cols-[minmax(0,1fr)_27rem]"
            : "bg-surface text-ink lg:grid-cols-[27rem_minmax(0,1fr)]",
        )}
      >
        <PanelBackground image={guide.backgroundImage} isDark={isDark} />

        <div className={cn("lg:row-start-1", !isDark && "lg:col-start-2")}>
          <h2 className="max-w-[36rem] font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-balance sm:text-4xl lg:text-[2.5rem]">
            {guide.title}
          </h2>
          <p className={cn("mt-5 max-w-[34rem] leading-relaxed sm:text-lg", isDark ? "text-white/75" : "text-body")}>
            {guide.description}
          </p>
        </div>

        <PagePreview
          pages={guide.previewPages}
          activeIndex={activeIndex}
          labels={labels}
          className={cn("lg:row-span-2 lg:row-start-1 lg:self-center", isDark ? "lg:col-start-2" : "lg:col-start-1")}
        />

        <div className={cn("lg:row-start-2", !isDark && "lg:col-start-2")}>
          <h3 className="font-display text-lg font-semibold">{labels.previewHeading}</h3>
          <ul className={cn("mt-3 border-t", isDark ? "border-white/15" : "border-line-strong")}>
            {guide.previewPages.map((previewPage, index) => (
              <li key={previewPage.page} className={cn("border-b", isDark ? "border-white/15" : "border-line-strong")}>
                <ContentsButton
                  previewPage={previewPage}
                  pageTemplate={labels.pageTemplate}
                  isActive={index === activeIndex}
                  isDark={isDark}
                  onSelect={() => setActiveIndex(index)}
                />
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-brand px-6.5 font-semibold text-white transition-colors duration-300 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              <Download aria-hidden="true" className="size-4" />
              {labels.downloadLabel}
            </button>
            <p className={cn("text-sm", isDark ? "text-white/70" : "text-body")}>
              {labels.lengthTemplate.replace("{pages}", String(guide.pages))}
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/**
 * Photo behind a panel, with a tint on top. The tint is strongest behind the text, so the
 * copy stays readable, and lighter behind the page preview, where the photo can show.
 */
function PanelBackground({ image, isDark }: { image: string; isDark: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <Image src={image} alt="" fill sizes="(min-width: 90rem) 80rem, 100vw" className="object-cover" />
      <div
        className={cn(
          "absolute inset-0",
          isDark
            ? "bg-night/85 lg:bg-transparent lg:bg-linear-to-r lg:from-night/95 lg:from-45% lg:to-night/35"
            : "bg-surface/88 lg:bg-transparent lg:bg-linear-to-l lg:from-surface/95 lg:from-50% lg:to-surface/30",
        )}
      />
      {isDark && (
        <div className="absolute inset-0 bg-[radial-gradient(60%_90%_at_100%_0%,rgba(139,0,13,0.6),transparent_70%)]" />
      )}
    </div>
  );
}

interface ContentsButtonProps {
  previewPage: CfoGuidePreviewPage;
  pageTemplate: string;
  isActive: boolean;
  isDark: boolean;
  onSelect: () => void;
}

/**
 * One line of the contents list. The selected line is marked with a red bar.
 * Phones show titles only, so the list stays short and the page above it stays in view.
 */
function ContentsButton({ previewPage, pageTemplate, isActive, isDark, onSelect }: ContentsButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onSelect}
      className={cn(
        "relative flex w-full cursor-pointer items-baseline justify-between gap-5 py-4 pl-5 text-left transition-colors duration-300",
        "before:absolute before:inset-y-3.5 before:left-0 before:w-0.75 before:rounded-full before:transition-colors before:duration-300",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
        isActive && (isDark ? "before:bg-brand-bright" : "before:bg-brand"),
        !isActive && (isDark ? "text-white/70 hover:text-white" : "text-body hover:text-ink"),
      )}
    >
      <span>
        <span className="block font-semibold">{previewPage.title}</span>
        <span className={cn("mt-1 hidden text-sm leading-relaxed sm:block", isDark ? "text-white/70" : "text-body")}>
          {previewPage.description}
        </span>
      </span>
      <span className={cn("shrink-0 text-sm", isDark ? "text-white/70" : "text-body")}>
        {pageTemplate.replace("{page}", String(previewPage.page))}
      </span>
    </button>
  );
}

interface PagePreviewProps {
  pages: CfoGuidePreviewPage[];
  activeIndex: number;
  labels: GuideLabels;
  className?: string;
}

/** The selected page on top of a small stack of paper. All pages are mounted so they cross-fade. */
function PagePreview({ pages, activeIndex, labels, className }: PagePreviewProps) {
  return (
    <div className={cn("relative mx-auto aspect-[210/297] w-[calc(100%-1.5rem)] max-w-[25rem]", className)}>
      <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-2 rotate-[2.5deg] rounded-sm bg-line-strong" />
      <div aria-hidden="true" className="absolute inset-0 translate-x-1.5 translate-y-1 rotate-[1.2deg] rounded-sm bg-surface-strong" />

      <div className="absolute inset-0 overflow-hidden rounded-sm bg-white shadow-[0_2rem_4rem_-1.5rem_rgba(0,0,0,0.55)]">
        {pages.map((previewPage, index) => (
          <Image
            key={previewPage.page}
            src={previewPage.image}
            alt={labels.previewAltTemplate
              .replace("{page}", String(previewPage.page))
              .replace("{title}", previewPage.title)}
            aria-hidden={index !== activeIndex}
            fill
            sizes="(min-width: 64rem) 25rem, 90vw"
            className={cn(
              "object-cover transition-opacity duration-500 ease-out-expo",
              index === activeIndex ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
    </div>
  );
}
