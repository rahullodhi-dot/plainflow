import { ArrowDown } from "lucide-react";

import { PageHero } from "@/components/shared/PageHero";
import type { SolutionsPageContent } from "@/types";

interface SolutionsHeroProps {
  hero: SolutionsPageContent["hero"];
  useCases: SolutionsPageContent["useCases"];
}

/** Top of /product-and-solutions: heading, introduction and quick links to the six use cases. */
export function SolutionsHero({ hero, useCases }: SolutionsHeroProps) {
  const { heading, contactLink, text } = hero.quickSolve;

  return (
    <PageHero
      eyebrow={hero.eyebrow}
      title={
        <>
          {hero.title.line1} <span className="text-brand sm:block">{hero.title.line2}</span>
        </>
      }
      aside={
        <nav aria-label={heading}>
          <p className="font-display text-xl font-semibold text-ink">{heading}</p>
          <p className="mt-1.5 mb-4 text-note leading-normal text-body">
            <a href={contactLink.href} className="font-semibold text-brand underline-offset-4 hover:underline">
              {contactLink.label}
            </a>
            {text}
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {useCases.map((useCase) => (
              <li key={useCase.id}>
                <a
                  href={`#${useCase.id}`}
                  className="group flex h-full items-center gap-3 rounded-2xl bg-mist p-4.5 shadow-[inset_0_0_0_0.0625rem_var(--color-mist-line)] transition duration-500 ease-out-expo hover:-translate-y-0.5 hover:bg-white hover:shadow-[inset_0_0_0_0.0625rem_var(--color-sky),0_1.25rem_2rem_-1.5rem_rgba(43,108,163,0.5)] lg:min-h-22"
                >
                  <span className="font-mono text-xs text-sky-deep">{useCase.number}</span>
                  <span className="flex-1 text-base leading-[1.3] font-semibold text-ink">{useCase.title}</span>
                  <ArrowDown
                    aria-hidden="true"
                    className="size-4 flex-none text-brand transition-transform duration-500 ease-out-expo group-hover:translate-y-0.75"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      }
    >
      <div className="mt-5 max-w-150 space-y-3 text-base leading-[1.6] text-body">
        {hero.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </PageHero>
  );
}
