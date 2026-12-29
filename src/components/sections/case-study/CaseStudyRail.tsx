"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FounderNameText } from "@/components/shared/FounderNameText";
import { siteConfig } from "@/config/site";
import type { CaseStudiesPageContent } from "@/types";

export interface TocItem {
  id: string;
  label: string;
}

interface CaseStudyRailProps {
  /** Sections of the story in page order, built by the page from the data labels. */
  items: TocItem[];
  labels: CaseStudiesPageContent["rail"];
}

/**
 * Sticky contents rail on the case study detail page (desktop only).
 * Highlights the section currently in view.
 */
export function CaseStudyRail({ items, labels }: CaseStudyRailProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const updateActive = () => {
      const triggerY = window.innerHeight * 0.4;
      let current = items[0]?.id ?? "";

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = item.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [items]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  return (
    <aside className="sticky top-24 hidden lg:block">
      <div>
        <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          {labels.title}
        </p>

        <nav aria-label={labels.title} className="flex flex-col">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[0.9375rem] transition-colors ${
                  isActive
                    ? "bg-[#F1F1F3] font-semibold text-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-[0.4375rem] w-[0.4375rem] flex-none rounded-full transition-colors ${
                    isActive ? "bg-brand" : "bg-[#C9C9CF]"
                  }`}
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Mini Demo Walkthrough CTA Card */}
      <div className="mt-8 rounded-[1.25rem] bg-[#F7F7F8] p-6 shadow-[inset_0_0_0_0.0625rem_#EDEDEF]">
        <p className="font-display text-[1.1875rem] font-semibold leading-[1.3] text-ink">
          {labels.cardTitle}
        </p>
        <p className="mt-2 text-sm leading-[1.6] text-muted">
          <FounderNameText text={labels.cardText} />
        </p>
        <Link
          href={siteConfig.bookDemoHref}
          className="mt-[1.125rem] inline-flex h-[2.875rem] items-center gap-2.5 rounded-full bg-brand px-[1.625rem] font-sans text-sm font-semibold text-white shadow-[0_18px_36px_-14px_rgba(179,18,30,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform hover:-translate-y-0.5 hover:bg-brand-hover"
        >
          <span>{labels.cardCta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  );
}
