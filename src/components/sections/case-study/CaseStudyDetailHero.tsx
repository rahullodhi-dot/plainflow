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
 * Sourced directly from CaseStudy.dc.html and CaseStudyR.dc.html.
 */
export function CaseStudyDetailHero({ study }: CaseStudyDetailHeroProps) {
  const { industry, company, heading, lead, image, badge, metrics } = study;
  const glanceMetrics = metrics.filter((m) => m.label !== "Industry");

  return (
    <>
      <section className="relative overflow-hidden contain-paint bg-ink text-white">
        {/* Bottom accent gradient strip */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-1.5 bg-gradient-to-r from-sky-soft to-sky"
        />

        {/* Ambient glowing radial light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-50 -right-55 h-[38.75rem] w-[38.75rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.5),rgba(139,0,13,0))] lg:-top-65 lg:-right-50 lg:h-[56.25rem] lg:w-[56.25rem]"
        />

        {/* Dotted texture (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block [background-image:radial-gradient(rgba(169,203,234,0.18)_1px,transparent_1.2px)] [background-size:1.625rem_1.625rem] [mask-image:radial-gradient(60%_80%_at_20%_20%,#000,transparent_75%)]"
        />

        <div className="relative z-10 mx-auto max-w-[60rem] px-5 pt-7 pb-7 sm:px-10 lg:max-w-[90rem] lg:px-20 lg:pt-9 lg:pb-11">
          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-[minmax(0,1fr)_35rem] lg:gap-18">
            {/* Left Column: Breadcrumb, Title, Lead & Desktop Glance Stats */}
            <div className="flex flex-col">
              <Reveal immediate>
                {/* Breadcrumb navigation */}
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-white/60 lg:gap-2.5"
                >
                  <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-1.5 text-white/60 transition-colors hover:text-white"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span>Case studies</span>
                  </Link>
                  <span className="text-white/30">/</span>
                  <span className="text-sky-soft">{industry}</span>
                </nav>

                <div className="mt-[1.625rem] lg:mt-8">
                  <Eyebrow
                    dashes="start"
                    dashClassName="w-6 lg:w-7 bg-brand-bright lg:bg-sky"
                    className="text-sky-soft"
                  >
                    <span className="hidden lg:inline">Customer story · </span>
                    {company}
                  </Eyebrow>

                  <h1 className="mt-4 lg:mt-5 font-display text-[2.25rem] leading-[1.12] font-semibold tracking-[-0.02em] text-white sm:text-[3.125rem] lg:text-[3.5rem] lg:leading-[1.08] lg:tracking-[-0.025em] text-balance">
                    {heading}
                  </h1>

                  <p className="mt-4 lg:mt-[1.375rem] max-w-[37.5rem] lg:max-w-[35rem] font-sans text-base leading-[1.65] text-white/72 lg:text-[1.0625rem]">
                    {lead}
                  </p>

                  {/* Primary CTA */}
                  <div className="mt-[1.375rem] lg:mt-7 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href={siteConfig.bookDemoHref}
                      className="inline-flex h-[3.25rem] items-center justify-center gap-2.5 rounded-[0.875rem] lg:rounded-full bg-brand px-6 lg:px-[1.625rem] font-sans text-base lg:text-[0.9375rem] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(179,18,30,0.75)] lg:shadow-[0_18px_36px_-14px_rgba(179,18,30,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
                    >
                      <span>Book a demo</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>

              {/* Desktop at-a-glance stats row (.glh) */}
              <Reveal
                immediate
                delay={100}
                className="mt-auto hidden grid-cols-3 border-t border-sky-soft/28 pt-[1.375rem] lg:grid"
              >
                {glanceMetrics.map((m, idx) => (
                  <div
                    key={m.label}
                    className={idx > 0 ? "border-l border-sky-soft/28 px-6" : "pr-6"}
                  >
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-white/55">
                      {m.label}
                    </p>
                    <p className="mt-1.5 font-display text-[1.3125rem] font-semibold tracking-[-0.02em] text-white">
                      {m.value}
                    </p>
                  </div>
                ))}
              </Reveal>
            </div>

            {/* Right Column: Hero Photo with Stat Callout Overlay */}
            <Reveal immediate delay={150}>
              <div className="relative aspect-[4/3.4] sm:aspect-[16/9] lg:aspect-auto lg:h-[35rem] w-full overflow-hidden rounded-[1.375rem] lg:rounded-[1.75rem] shadow-[0_1.875rem_3.75rem_-2.25rem_rgba(0,0,0,0.9)] lg:shadow-[0_3.75rem_6.25rem_-3.125rem_rgba(0,0,0,0.9)]">
                <Image
                  src={image}
                  alt={company}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 35rem"
                  className="object-cover object-center"
                />

                {/* Dark Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,8,0)_45%,rgba(5,5,8,0.65))] lg:bg-[linear-gradient(180deg,rgba(5,5,8,0)_45%,rgba(5,5,8,0.7))]"
                />

                {/* Big Stat Callout in bottom left */}
                <div className="absolute bottom-[1.125rem] left-5 text-white lg:bottom-8 lg:left-9">
                  <span className="block font-display text-[3rem] leading-none font-semibold tracking-[-0.03em] lg:text-[5rem]">
                    {badge.value}
                  </span>
                  <span className="mt-2 lg:mt-2.5 block font-mono text-xs uppercase tracking-[0.08em] text-white/80">
                    {badge.label}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mobile & Tablet at-a-glance card (.gl) */}
      <div className="bg-white lg:hidden">
        <div className="mx-auto -mt-2 max-w-[60rem] px-5 pt-7 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-2 overflow-hidden rounded-[1.25rem] bg-white shadow-[0_1.5rem_3.125rem_-2rem_rgba(10,10,11,0.45),0_0_0_0.0625rem_#EDEDEF] sm:grid-flow-col sm:auto-cols-fr">
              {glanceMetrics.map((m) => (
                <div
                  key={m.label}
                  className="border-t border-l border-sky-soft/60 p-[1.125rem] max-sm:[&:nth-child(-n+2)]:border-t-0 max-sm:[&:nth-child(odd)]:border-l-0 sm:border-t-0 sm:first:border-l-0"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                    {m.label}
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
