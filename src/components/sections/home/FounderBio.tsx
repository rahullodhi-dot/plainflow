"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

import { cn } from "@/lib/utils";

interface FounderBioProps {
  /** One entry per paragraph. The first is always visible. */
  paragraphs: string[];
  readMoreLabel: string;
  readLessLabel: string;
}

/**
 * Founder bio with a Read more toggle. Used in FounderAbout on the homepage.
 * The first paragraph always shows, the rest slide open and closed below it.
 */
export function FounderBio({ paragraphs, readMoreLabel, readLessLabel }: FounderBioProps) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = useId();
  const [intro, ...details] = paragraphs;

  return (
    <div className="mt-3.5 text-base leading-[1.6] text-body lg:mt-6">
      <p>{intro}</p>

      <div
        id={detailsId}
        inert={!isOpen}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-400 ease-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          {details.map((paragraph) => (
            <p key={paragraph} className="pt-4">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={detailsId}
        className="mt-2 inline-flex h-8 cursor-pointer items-center gap-1.5 font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ink"
      >
        {isOpen ? readLessLabel : readMoreLabel}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform duration-400 ease-out", isOpen && "rotate-180")}
        />
      </button>
    </div>
  );
}
