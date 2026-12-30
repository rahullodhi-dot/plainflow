import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  /** Id for the h1, when the section is labelled by it. */
  titleId?: string;
  /** Link back to the parent page, shown above the eyebrow. */
  breadcrumb?: ReactNode;
  /** Intro text and any buttons under the heading. */
  children?: ReactNode;
  /** Visual on the right on desktop, underneath on smaller screens. */
  aside?: ReactNode;
  className?: string;
}

/**
 * The one page top used by every page except the homepage: white background, text on the
 * left, one visual on the right, and the same height, spacing and heading size everywhere.
 * Change it here and every page follows.
 */
export function PageHero({ eyebrow, title, titleId, breadcrumb, children, aside, className }: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden border-b border-mist-line bg-white", className)}>
      {/* Soft blue dot texture behind the heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(78,159,216,0.28)_1px,transparent_1.2px)] bg-size-[1.625rem_1.625rem] mask-[radial-gradient(55%_80%_at_0%_0%,#000,transparent_75%)]"
      />

      <div className="relative mx-auto grid max-w-240 items-center gap-10 px-5 py-12 sm:px-10 sm:py-16 lg:min-h-140 lg:max-w-360 lg:grid-cols-[minmax(0,1fr)_35rem] lg:gap-18 lg:px-20 lg:py-14">
        <Reveal immediate className="min-w-0">
          {breadcrumb && <div className="mb-1.5">{breadcrumb}</div>}
          <Eyebrow dashes="start">{eyebrow}</Eyebrow>
          <h1 id={titleId} className="heading-page mt-5 text-ink">
            {title}
          </h1>
          {children}
        </Reveal>

        {aside && (
          <Reveal immediate delay={100} className="min-w-0">
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Intro paragraph under a page heading. */
export function PageHeroText({ children }: { children: ReactNode }) {
  return <p className="mt-5 max-w-150 text-base leading-[1.65] text-body sm:text-lg sm:leading-[1.6]">{children}</p>;
}
