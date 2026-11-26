import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import type { CaseStudyItem } from "@/types";

interface CaseStudyDetailHeroProps {
  study: CaseStudyItem;
}

/**
 * Editorial Hero for individual Case Study pages (/case-studies/[slug]).
 * Sourced directly from CaseStudy.dc.html.
 */
export function CaseStudyDetailHero({ study }: CaseStudyDetailHeroProps) {
  const { industry, company, heading, lead, image, badge, metrics } = study;

  return (
    <section className="relative overflow-hidden contain-paint bg-ink pt-10 pb-14 text-white sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
      {/* Bottom accent gradient strip */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-1.5 bg-gradient-to-r from-sky-soft to-sky"
      />

      {/* Ambient glowing radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-64 -right-48 h-[56rem] w-[56rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.5),transparent)]"
      />

      {/* Dotted texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(169,203,234,0.18)_1px,transparent_1.2px)] [background-size:1.625rem_1.625rem] [mask-image:radial-gradient(60%_80%_at_20%_20%,#000,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-[minmax(0,1fr)_35rem] lg:gap-18">
          {/* Left Column: Breadcrumb, Title, Lead & Stats */}
          <div className="flex flex-col justify-between">
            <Reveal immediate>
              {/* Breadcrumb navigation */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.08em] text-white/60">
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Case studies</span>
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-sky-soft">{industry}</span>
              </nav>

              <div className="mt-8">
                <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-soft">
                  Customer story · {company}
                </Eyebrow>

                <h1 className="mt-5 font-display text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[3.125rem] lg:leading-[1.08] text-balance">
                  {heading}
                </h1>

                <p className="mt-5 max-w-[35rem] font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                  {lead}
                </p>

                {/* Primary CTA */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={siteConfig.bookDemoHref}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 font-sans text-sm font-semibold text-white shadow-[0_0.875rem_1.75rem_-0.875rem_rgba(139,0,13,0.8)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
                  >
                    <span>Book a demo</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* At-a-glance stats row */}
            <Reveal immediate delay={100}>
              <div className="mt-10 grid grid-cols-3 gap-3 border-t border-sky-soft/30 pt-6 sm:gap-6">
                {metrics.map((m, idx) => (
                  <div
                    key={m.label}
                    className={idx > 0 ? "border-l border-sky-soft/30 pl-3 sm:pl-6" : ""}
                  >
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-white/60">
                      {m.label}
                    </p>
                    <p className="mt-1.5 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      {m.value.includes("→") ? (
                        <>
                          Weeks <span className="text-brand-bright">→</span> days
                        </>
                      ) : (
                        m.value
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Hero Photo with Stat Callout Overlay */}
          <Reveal immediate delay={150}>
            <div className="relative min-h-[22rem] w-full overflow-hidden rounded-[1.5rem] border border-white/10 shadow-[0_2.5rem_5rem_-2.5rem_rgba(0,0,0,0.9)] sm:min-h-[26rem] lg:h-full">
              <Image
                src={image}
                alt={company}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 35rem"
                className="object-cover object-center filter saturate-90 contrast-[1.03]"
              />

              {/* Dark Gradient Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050508]/85 via-transparent via-50% to-[#050508]/30"
              />

              {/* Big Stat Callout in bottom left */}
              <div className="absolute bottom-7 left-7 text-white sm:bottom-9 sm:left-9">
                <span className="block font-display text-6xl font-semibold tracking-[-0.03em] drop-shadow-lg sm:text-7xl lg:text-[5rem] lg:leading-none">
                  {badge.value}
                </span>
                <span className="mt-2 block font-mono text-xs uppercase tracking-[0.08em] text-white/80">
                  {badge.label}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
