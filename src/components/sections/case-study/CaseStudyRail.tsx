"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { siteConfig } from "@/config/site";

interface TocItem {
  id: string;
  label: string;
}

const TOC_ITEMS: TocItem[] = [
  { id: "cd-ch", label: "The challenge" },
  { id: "cd-ap", label: "The approach" },
  { id: "cd-out", label: "The outcome" },
  { id: "cd-vo", label: "In their words" },
  { id: "cd-rel", label: "More stories" },
];

/**
 * Sticky Table of Contents rail on the case study detail page.
 * Tracks current active section using IntersectionObserver.
 */
export function CaseStudyRail() {
  const [activeId, setActiveId] = useState<string>("cd-ch");

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    TOC_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  return (
    <aside className="sticky top-24 hidden flex-col gap-8 lg:flex">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
          On this page
        </p>

        <nav aria-label="Table of contents" className="mt-3.5 flex flex-col space-y-1">
          {TOC_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-surface text-ink font-semibold"
                    : "text-muted hover:bg-surface/60 hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full transition-transform ${
                    isActive ? "scale-125 bg-brand" : "bg-line-strong group-hover:bg-muted"
                  }`}
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Mini Demo Walkthrough CTA Card */}
      <div className="rounded-[1.25rem] border border-line-strong/60 bg-surface/80 p-6 shadow-sm">
        <p className="font-display text-lg font-semibold leading-tight text-ink">
          See it on your own entities.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          A 30-minute walkthrough with Naveen.
        </p>
        <Link
          href={siteConfig.bookDemoHref}
          className="mt-4.5 inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 font-sans text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-hover"
        >
          <span>Book a demo</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  );
}
