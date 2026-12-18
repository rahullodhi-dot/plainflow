import Image from "next/image";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { CaseStudiesPageContent, CaseStudyItem } from "@/types";

interface CaseStudiesIndexProps {
  stories: CaseStudiesPageContent["stories"];
  studies: CaseStudyItem[];
}

/**
 * "How finance teams got there" card grid on /case-studies.
 * Each card jumps to that customer's full section further down the page.
 * The three small facts under the heading only show on desktop.
 */
export function CaseStudiesIndex({ stories, studies }: CaseStudiesIndexProps) {
  const { eyebrow, title, linkLabel } = stories;

  return (
    <section id="stories" className="bg-white py-14 lg:pt-24 lg:pb-30">
      <div className="mx-auto max-w-240 px-5 sm:px-10 lg:max-w-360 lg:px-20">
        <Reveal>
          <Eyebrow dashes="start">{eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[1.875rem] leading-[1.16] font-semibold tracking-[-0.02em] text-ink sm:text-[2.375rem] lg:mt-5 lg:text-[2.625rem] lg:leading-[1.12]">
            {title}
          </h2>
        </Reveal>

        <div className="mt-7 grid gap-4.5 md:grid-cols-3 lg:mt-9 lg:gap-7">
          {studies.map((study, index) => (
            <Reveal key={study.id} delay={index * 100} className="h-full">
              <a
                href={`#${study.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.375rem] bg-white shadow-[0_0_0_0.0625rem_#E2E2E6,0_1.375rem_2.75rem_-1.75rem_rgba(20,30,70,0.28)] transition duration-600 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_0_0_0.0625rem_rgba(139,0,13,0.35),0_2.125rem_3.75rem_-1.75rem_rgba(20,30,70,0.4)] lg:rounded-[1.625rem]"
              >
                {/* Photo with the headline result */}
                <div className="relative h-55 flex-none overflow-hidden bg-night lg:h-75">
                  <Image
                    src={study.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover saturate-85 transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,5,8,0.9)_0%,rgba(5,5,8,0.45)_55%,rgba(5,5,8,0.2)_100%),linear-gradient(160deg,rgba(139,0,13,0)_50%,rgba(139,0,13,0.3)_100%)]"
                  />
                  <p className="absolute top-4.5 left-5 font-mono text-xs font-medium tracking-[0.08em] text-white/85 uppercase lg:top-5.5 lg:left-6">
                    {study.industry}
                  </p>
                  <p className="absolute inset-x-5 bottom-4.5 text-white lg:inset-x-6 lg:bottom-5.5">
                    <span className="block font-display text-[3.5rem] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap lg:text-[4.75rem]">
                      {study.badge.value}
                    </span>
                    <span className="mt-1.5 block text-base font-medium text-white/85 lg:mt-2 lg:text-[1.0625rem]">
                      {study.badge.label}
                    </span>
                  </p>
                </div>

                <div className="flex flex-1 flex-col px-5.5 pt-5 pb-5.5 lg:px-7 lg:pt-6.5 lg:pb-7">
                  <p className="font-mono text-xs tracking-[0.08em] text-muted uppercase">
                    {study.company}
                  </p>
                  <h3 className="mt-2.5 font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.015em] text-balance text-ink lg:mt-3 lg:text-2xl">
                    {study.heading}
                  </h3>

                  {/* Pushed to the bottom so the facts line up across cards */}
                  <div className="mt-auto hidden pt-5.5 lg:block">
                    <dl className="grid grid-cols-3 gap-3 border-t border-line pt-4.5">
                      {study.metrics.map((metric, metricIndex) => (
                        <div key={metric.label}>
                          <dt className="font-mono text-[0.6875rem] tracking-[0.06em] text-muted uppercase">
                            {metric.label}
                          </dt>
                          <dd
                            className={cn(
                              "mt-1.5 font-display text-[1.0625rem] font-semibold",
                              metricIndex === study.metrics.length - 1 ? "text-brand" : "text-ink",
                            )}
                          >
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <p className="mt-auto pt-3.5 text-[0.9375rem] font-semibold text-brand lg:mt-0 lg:pt-5.5">
                    <span className="flex items-center gap-2.5 border-t border-line pt-3.5 lg:border-0 lg:pt-0">
                      {linkLabel}
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-400 ease-out-expo group-hover:translate-x-1.5"
                      >
                        →
                      </span>
                    </span>
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
