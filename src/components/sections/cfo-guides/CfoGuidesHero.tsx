import Image from "next/image";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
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
    <section className="relative overflow-hidden bg-white pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-[5.25rem] lg:pb-16">
      {/* Ambient dotted texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(78,159,216,0.22)_1px,transparent_1.2px)] [background-size:1.625rem_1.625rem] [mask-image:radial-gradient(60%_80%_at_85%_30%,#000,transparent_70%)]"
      />

      {/* Decorative Wave Curves SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 h-[26.25rem] w-full [mask-image:linear-gradient(90deg,#000_88%,transparent)]"
      >
        <defs>
          <linearGradient
            id="cgw"
            x1="700"
            y1="0"
            x2="1440"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#A9CBEA" stopOpacity="0" />
            <stop offset="0.45" stopColor="#4E9FD8" stopOpacity="0.4" />
            <stop offset="1" stopColor="#8B000D" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <g stroke="url(#cgw)" strokeWidth="0.9" strokeDasharray="1.2 4.2" strokeLinecap="round">
          <path d="M1460 -20 C 1180 -40, 1000 184, 760 211.0" />
          <path d="M1460 2 C 1180 -16, 1000 187, 760 211.3" />
          <path d="M1460 24 C 1180 8, 1000 190, 760 211.6" />
          <path d="M1460 46 C 1180 31, 1000 193, 760 211.9" />
          <path d="M1460 68 C 1180 55, 1000 195, 760 212.1" />
          <path d="M1460 90 C 1180 79, 1000 198, 760 212.4" />
          <path d="M1460 111 C 1180 103, 1000 201, 760 212.7" />
          <path d="M1460 133 C 1180 127, 1000 204, 760 213.0" />
          <path d="M1460 155 C 1180 150, 1000 207, 760 213.3" />
          <path d="M1460 177 C 1180 174, 1000 210, 760 213.6" />
          <path d="M1460 199 C 1180 198, 1000 213, 760 213.9" />
          <path d="M1460 221 C 1180 222, 1000 215, 760 214.1" />
          <path d="M1460 243 C 1180 246, 1000 218, 760 214.4" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_31rem] lg:gap-20">
          {/* Left Column: Heading & Description */}
          <Reveal immediate>
            <div>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>

              <h1 className="mt-5 font-display text-[2.5rem] leading-[1.08] font-semibold tracking-[-0.02em] text-ink sm:text-5xl lg:text-[4rem] lg:leading-[1.12]">
                {title.lead}
                <br />
                <span className="text-brand">{title.highlight}</span>
              </h1>

              <p className="mt-6 max-w-[37.5rem] font-sans text-base leading-relaxed text-body sm:text-lg">
                {description}
              </p>
            </div>
          </Reveal>

          {/* Right Column: guide covers */}
          <Reveal delay={150}>
            <ul className="grid max-w-[31rem] grid-cols-2 gap-5 sm:gap-8">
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
