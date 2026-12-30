import Image from "next/image";

import { PageHero, PageHeroText } from "@/components/shared/PageHero";
import type { CfoGuideItem, CfoGuidesPageContent } from "@/types";

interface CfoGuidesHeroProps {
  hero: CfoGuidesPageContent["hero"];
  guides: CfoGuideItem[];
}

/**
 * CFO Guides page hero section.
 *
 * Headline on the left. On the right the real guide covers, each one a link that scrolls
 * to its guide further down the page.
 */
export function CfoGuidesHero({ hero, guides }: CfoGuidesHeroProps) {
  const { eyebrow, title, description } = hero;

  return (
    <PageHero
      eyebrow={eyebrow}
      title={
        <>
          {title.lead} <span className="text-brand">{title.highlight}</span>
        </>
      }
      aside={
            <ul className="mx-auto grid max-w-128 grid-cols-2 gap-5 sm:gap-8">
              {guides.map((guide) => (
                <li key={guide.id}>
                  <a
                    href={`#${guide.id}`}
                    className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand"
                  >
                    <div className="relative aspect-[210/297] overflow-hidden rounded-md bg-night shadow-[0_1.75rem_3rem_-1.25rem_rgba(11,18,36,0.5)] transition-transform duration-600 ease-out-expo group-hover:-translate-y-1.5">
                      <Image
                        src={guide.image}
                        alt={guide.title}
                        fill
                        preload
                        sizes="(min-width: 64rem) 15rem, 45vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-5 text-sm font-medium text-ink transition-colors duration-300 group-hover:text-brand sm:text-base">
                      {guide.purpose}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
      }
    >
      <PageHeroText>{description}</PageHeroText>
    </PageHero>
  );
}
