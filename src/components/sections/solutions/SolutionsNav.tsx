"use client";

import { useEffect, useState } from "react";

import type { UseCaseItem } from "@/types";

interface SolutionsNavProps {
  useCases: UseCaseItem[];
}

/**
 * Sticky sub-navigation bar for the 6 use cases.
 *
 * Sticks right beneath the main site header.
 * Uses a lightweight passive IntersectionObserver to track the active section
 * and highlight the corresponding pill without scroll event listeners.
 */
export function SolutionsNav({ useCases }: SolutionsNavProps) {
  const [activeId, setActiveId] = useState<string>(useCases[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -65% 0px",
      },
    );

    useCases.forEach((uc) => {
      const el = document.getElementById(uc.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [useCases]);

  return (
    <nav
      aria-label="Use cases"
      className="sticky top-16 z-20 sm:top-18 border-b border-sky-soft/60 bg-white/95 backdrop-blur-md transition-all duration-300"
    >
      <div className="mx-auto flex max-w-[90rem] gap-2 overflow-x-auto px-5 py-3 scrollbar-none sm:px-8 lg:px-20">
        {useCases.map((uc) => {
          const isActive = activeId === uc.id;

          return (
            <a
              key={uc.id}
              href={`#${uc.id}`}
              className={`flex flex-none items-center gap-2 rounded-full px-4 py-2 font-sans text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-ink text-white shadow-md"
                  : "bg-transparent text-body hover:bg-sky-soft/20 hover:text-ink"
              }`}
            >
              <span
                className={`font-mono text-xs ${
                  isActive ? "text-sky-soft" : "text-sky-deep"
                }`}
              >
                {uc.number}
              </span>
              <span>{uc.title}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
