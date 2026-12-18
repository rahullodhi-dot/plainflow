import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudyItem } from "@/types";

interface CaseStudyRelatedProps {
  currentSlug: string;
  studies: CaseStudyItem[];
}

/**
 * Related Case Studies section at the bottom of /case-studies/[slug].
 * Shows the remaining 2 customer stories to keep the user reading.
 */
export function CaseStudyRelated({ currentSlug, studies }: CaseStudyRelatedProps) {
  const otherStories = studies.filter((s) => s.slug !== currentSlug).slice(0, 2);

  return (
    <section id="cd-rel" className="scroll-mt-28 bg-white pt-10 pb-12 lg:pt-0 lg:pb-30">
      <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <Reveal>
          <div className="mb-[1.375rem] flex items-end justify-between lg:mb-9">
            <div>
              <Eyebrow dashes="start" dashClassName="w-6 lg:w-7 bg-brand lg:bg-sky">
                More customer stories
              </Eyebrow>
              <h2 className="mt-3.5 font-display text-[1.75rem] leading-[1.18] font-semibold tracking-[-0.02em] text-ink sm:text-[2.125rem] lg:text-4xl lg:leading-[1.15]">
                Keep reading.
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="hidden lg:inline-flex h-[3.25rem] items-center rounded-full px-[1.625rem] font-sans text-[0.9375rem] font-semibold text-ink shadow-[inset_0_0_0_0.09375rem_#DCDCE0] transition-transform duration-400 ease-out-expo hover:-translate-y-0.5 hover:bg-surface/60"
            >
              All case studies
            </Link>
          </div>
        </Reveal>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:gap-6">
          {otherStories.map((story, idx) => (
            <Reveal key={story.id} delay={idx * 100}>
              <Link
                href={`/case-studies/${story.slug}`}
                className="group relative block h-[18.75rem] overflow-hidden rounded-[1.25rem] bg-ink lg:h-[32rem] lg:rounded-[1.625rem] lg:shadow-[0_2.5rem_5rem_-2.875rem_rgba(10,10,14,0.8)]"
              >
                {/* Background Photo */}
                <Image
                  src={story.image}
                  alt={story.company}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-[scale] duration-1400 ease-out-expo lg:group-hover:scale-106"
                />

                {/* Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,8,0.35)_0%,rgba(5,5,8,0)_35%,rgba(5,5,8,0.88)_100%)]"
                />

                {/* Industry Tag */}
                <span className="absolute top-4 left-[1.125rem] font-mono text-xs uppercase tracking-[0.08em] text-white/85 lg:top-[1.625rem] lg:left-[1.875rem]">
                  {story.industry}
                </span>

                {/* Bottom Content: Company, Heading, Arrow */}
                <div className="absolute inset-x-[1.125rem] bottom-[1.125rem] flex items-end justify-between gap-3.5 text-white lg:inset-x-[1.875rem] lg:bottom-7 lg:gap-5">
                  <div>
                    <p className="font-sans text-[0.8125rem] text-white/70 lg:font-mono lg:text-xs lg:uppercase lg:tracking-[0.08em] lg:text-white/75">
                      {story.company}
                    </p>
                    <h3 className="mt-1 font-display text-[1.375rem] leading-[1.2] font-semibold text-white lg:mt-2.5 lg:text-[2.375rem] lg:leading-[1.15] lg:tracking-[-0.02em]">
                      {story.heading}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white text-ink transition-transform duration-600 ease-out-expo lg:h-12 lg:w-12 lg:text-lg lg:group-hover:translate-x-1.5"
                  >
                    <ArrowRight className="h-4 w-4 lg:h-5 lg:w-5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
