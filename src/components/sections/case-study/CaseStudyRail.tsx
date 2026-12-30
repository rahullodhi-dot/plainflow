"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { FounderNameText } from "@/components/shared/FounderNameText";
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
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-base transition-colors ${
                  isActive
                    ? "bg-mist font-semibold text-ink"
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

      {/* Walkthrough card. The closing banner holds the page's only Book a demo button */}
      <div className="mt-8 rounded-[1.25rem] bg-mist p-6 shadow-[inset_0_0_0_0.0625rem_var(--color-mist-line)]">
        <p className="font-display text-lg leading-[1.3] font-semibold text-ink">{labels.cardTitle}</p>
        <p className="mt-2 text-sm leading-[1.6] text-muted">
          <FounderNameText text={labels.cardText} />
        </p>
        <Link
          href={labels.founder.href}
          aria-label={labels.founder.ariaLabel}
          className="group mt-4.5 flex items-center gap-3 border-t border-mist-line pt-4.5"
        >
          <Image
            src={labels.founder.image}
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full object-cover object-top"
          />
          <span>
            <span className="block text-sm font-semibold text-ink transition-colors group-hover:text-brand">
              {labels.founder.name}
            </span>
            <span className="block text-sm text-muted">{labels.founder.role}</span>
          </span>
        </Link>
      </div>
    </aside>
  );
}
