"use client";

import { useState } from "react";

import type { FaqItem } from "@/types";

interface FaqAccordionProps {
  items: FaqItem[];
}

/**
 * Interactive FAQ accordion list.
 *
 * Sits in the right column of the homepage FAQ section.
 * Supports smooth keyboard disclosure, animated expand/collapse,
 * and rotating indicator icons matching the prototype.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  // First question open by default, as in the prototype
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const isLast = index === items.length - 1;

        return (
          <div
            key={item.id}
            className={`border-t border-sky-soft/70 transition-colors ${
              isLast ? "border-b" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="group grid w-full cursor-pointer grid-cols-[2.75rem_minmax(0,1fr)_2.5rem] items-center gap-4 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ink sm:gap-5"
            >
              {/* Question Number */}
              <span className="font-mono text-sm font-medium text-sky-deep">
                {item.number}
              </span>

              {/* Question Title */}
              <span className="font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-brand sm:text-xl">
                {item.question}
              </span>

              {/* Rotating +/- Circular Icon */}
              <span
                aria-hidden="true"
                className={`relative ml-auto flex h-10 w-10 items-center justify-center rounded-full transition-all duration-500 ease-out ${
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

            {/* Answer Drawer */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pt-1 pr-4 pb-6.5 pl-11 sm:pl-[3.75rem] sm:pr-8">
                  <p className="max-w-[40rem] font-sans text-base leading-relaxed text-body">
                    {item.answer}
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
