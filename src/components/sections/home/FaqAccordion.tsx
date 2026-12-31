"use client";

import { useState } from "react";

import { FounderNameText } from "@/components/shared/FounderNameText";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types";

interface FaqAccordionProps {
  items: FaqItem[];
  /** Adds schema.org FAQPage attributes, so search engines and AI tools can read the answers. */
  withSchema?: boolean;
}

/** Microdata attributes for one element, or nothing when the list has no schema. */
function schemaItem(withSchema: boolean, type: string, itemProp?: string) {
  return withSchema ? { itemScope: true, itemType: `https://schema.org/${type}`, itemProp } : {};
}

/**
 * Interactive FAQ accordion list.
 *
 * Sits in the right column of the homepage FAQ section.
 * Supports smooth keyboard disclosure, animated expand/collapse,
 * and rotating indicator icons matching the prototype.
 */
export function FaqAccordion({ items, withSchema = false }: FaqAccordionProps) {
  // First question open by default, as in the prototype
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full" {...schemaItem(withSchema, "FAQPage")}>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const isLast = index === items.length - 1;

        return (
          <div
            key={item.id}
            {...schemaItem(withSchema, "Question", "mainEntity")}
            className={cn(
              "border-t border-sky-soft/70 transition-[background-color,box-shadow] duration-500",
              isLast && "border-b",
              // Phones and tablets: each question is its own card, tinted red while open
              "max-lg:mb-3 max-lg:rounded-2xl max-lg:border-0 max-lg:px-4 sm:max-lg:px-6",
              isOpen
                ? "max-lg:bg-linear-to-b max-lg:from-[#FFF5F6] max-lg:to-white max-lg:shadow-[inset_0_0_0_1px_rgba(139,0,13,0.25),0_1.25rem_2.5rem_-1.75rem_rgba(139,0,13,0.45)]"
                : "max-lg:bg-white max-lg:shadow-[inset_0_0_0_1px_#E4E4E7,0_0.75rem_1.5rem_-1.25rem_rgba(10,10,14,0.25)]",
            )}
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="group grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_2.25rem] items-center gap-3 py-4.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ink sm:gap-5 lg:grid-cols-[2.75rem_minmax(0,1fr)_2.5rem] lg:py-6"
            >
              {/* Question Number */}
              <span
                className={cn(
                  "font-mono text-sm font-medium text-sky-deep",
                  "max-lg:rounded-md max-lg:px-1.5 max-lg:py-0.5 max-lg:text-xs",
                  isOpen ? "max-lg:bg-brand max-lg:text-white" : "max-lg:bg-sky-soft/25",
                )}
              >
                {item.number}
              </span>

              {/* Question Title */}
              <span itemProp={withSchema ? "name" : undefined} className="font-display text-base font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-brand sm:text-xl">
                {item.question}
              </span>

              {/* Rotating +/- Circular Icon */}
              <span
                aria-hidden="true"
                className={`relative ml-auto flex size-9 items-center lg:size-10 justify-center rounded-full transition-all duration-500 ease-out ${
                  isOpen
                    ? "rotate-45 bg-brand text-white shadow-none"
                    : "bg-transparent text-ink shadow-[inset_0_0_0_1.5px_#A9CBEA] group-hover:shadow-[inset_0_0_0_1.5px_#4E9FD8]"
                }`}
              >
                {/* Horizontal bar */}
                <span
                  className={`absolute h-[1.75px] w-3.5 rounded-xs transition-colors duration-300 ${
                    isOpen ? "bg-white" : "bg-ink"
                  }`}
                />
                {/* Vertical bar */}
                <span
                  className={`absolute h-3.5 w-[1.75px] rounded-xs transition-colors duration-300 ${
                    isOpen ? "bg-white" : "bg-ink"
                  }`}
                />
              </span>
            </button>

            {/* Answer Drawer. inert keeps links in a closed answer out of the keyboard order */}
            <div
              {...schemaItem(withSchema, "Answer", "acceptedAnswer")}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pt-0 pb-5 lg:pt-1 lg:pr-8 lg:pb-6.5 lg:pl-[3.75rem]">
                  <p itemProp={withSchema ? "text" : undefined} className="max-w-[40rem] font-sans text-note leading-relaxed text-body lg:text-base">
                    <FounderNameText text={item.answer} />
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
