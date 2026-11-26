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
    <section id="cd-rel" className="scroll-mt-28 border-t border-line bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-deep">
                More customer stories
              </Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
                Keep reading.
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 font-sans text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-surface"
            >
              <span>All case studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {/* 2-Column Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {otherStories.map((story, idx) => (
            <Reveal key={story.id} delay={idx * 100}>
              <Link
                href={`/case-studies/${story.slug}`}
                className="group relative flex h-[26rem] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-ink p-7 text-white shadow-lg transition-transform duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-2xl sm:h-[30rem] sm:p-9"
              >
                {/* Background Photo */}
                <Image
                  src={story.image}
                  alt={story.company}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />

                {/* Gradient Overlays */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-ink/30"
                />

                {/* Industry Tag */}
                <span className="relative z-10 font-mono text-xs uppercase tracking-[0.08em] text-sky-soft">
                  {story.industry}
                </span>

                {/* Bottom Content: Company, Heading, Arrow */}
                <div className="relative z-10 flex items-end justify-between gap-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.08em] text-white/70">
                      {story.company}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold leading-snug tracking-tight text-white group-hover:text-brand-bright transition-colors sm:text-3xl text-balance">
                      {story.heading}
                    </h3>
                  </div>

                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all group-hover:bg-brand group-hover:scale-110">
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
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
