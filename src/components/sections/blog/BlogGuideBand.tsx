import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogPageContent } from "@/types";

interface BlogGuideBandProps {
  guideBand: BlogPageContent["guideBand"];
}

export function BlogGuideBand({ guideBand }: BlogGuideBandProps) {
  const { eyebrow, title, description, coverImage, primaryCta, secondaryCta } =
    guideBand;

  return (
    <section className="bg-white pb-14 lg:pb-24">
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.5rem] lg:rounded-[1.75rem] p-[1.75rem_1.375rem] sm:p-10 lg:py-12 lg:px-16 text-white bg-[radial-gradient(80%_60%_at_100%_0%,rgba(139,0,13,0.55),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] shadow-[0_2.5rem_5rem_-2.75rem_rgba(10,10,14,0.75),inset_0_0_0_1px_rgba(255,255,255,0.1)]">
            <div className="grid grid-cols-1 items-center gap-[1.375rem] lg:grid-cols-[12.5rem_minmax(0,1fr)_auto] lg:gap-14">
              <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-5 items-center sm:grid-cols-[8.75rem_minmax(0,1fr)] sm:gap-9 lg:contents">
                {/* Left Column: Angled Book Cover */}
                <div
                  aria-hidden="true"
                  className="relative flex items-center justify-center lg:h-[12.5rem]"
                >
                  {/* Radiant Glow Behind Book */}
                  <div className="hidden lg:block pointer-events-none absolute -left-30 -top-30 h-[26.25rem] w-[26.25rem] rounded-full bg-[radial-gradient(closest-side,rgba(221,43,76,0.22),transparent)] opacity-60" />

                  {/* Angled Book Stack */}
                  <div className="relative h-[8.5rem] w-24 sm:h-[12.375rem] sm:w-[8.75rem] lg:h-[13rem] lg:w-[9.375rem]">
                    {/* Underlay page */}
                    <div className="hidden lg:block absolute left-4 -top-1 h-full w-full rotate-[5deg] rounded-[4px_10px_10px_4px] bg-[#E9E9EC] opacity-90" />
                    {/* Front Cover */}
                    <div className="absolute inset-0 -rotate-3 overflow-hidden rounded-[4px] lg:rounded-[4px_10px_10px_4px] shadow-[0_1.25rem_2.5rem_-1rem_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.16)] lg:shadow-[0_1.875rem_3.125rem_-1.125rem_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.16)]">
                      <Image
                        src={coverImage}
                        alt=""
                        fill
                        sizes="150px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                {/* Center Column: Text */}
                <div>
                  <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-soft">
                    {eyebrow}
                  </Eyebrow>

                  <h3 className="mt-3 lg:mt-4 font-display text-2xl font-semibold leading-[1.25] tracking-[-0.015em] text-white lg:text-[2rem]">
                    {title}
                  </h3>

                  <p className="mt-2 lg:mt-3 max-w-[35rem] font-sans text-[0.9375rem] lg:text-base leading-[1.6] text-white/72">
                    {description}
                  </p>
                </div>
              </div>

              {/* Right Column: Actions */}
              <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col lg:gap-3 shrink-0">
                <Link
                  href={primaryCta.href}
                  className="inline-flex h-[3.25rem] items-center justify-center gap-2.5 rounded-[0.875rem] lg:rounded-full bg-brand px-6 lg:px-[1.625rem] font-sans text-base lg:text-[0.9375rem] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(179,18,30,0.75)] lg:shadow-[0_18px_36px_-14px_rgba(179,18,30,0.75)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href={secondaryCta.href}
                  className="inline-flex h-[3.25rem] items-center justify-center rounded-[0.875rem] lg:rounded-full border-0 shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.35)] px-6 lg:px-[1.625rem] font-sans text-base lg:text-[0.9375rem] font-semibold text-white transition-all hover:bg-white/[0.08] hover:-translate-y-0.5"
                >
                  {secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
