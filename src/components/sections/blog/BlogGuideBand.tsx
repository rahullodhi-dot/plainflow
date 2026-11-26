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
    <section className="bg-white pb-20 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] p-8 sm:p-12 lg:p-14 text-white bg-[radial-gradient(60%_120%_at_100%_0%,rgba(139,0,13,0.55),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] shadow-[0_2.5rem_5rem_-2.75rem_rgba(10,10,14,0.75),inset_0_0_0_1px_rgba(255,255,255,0.1)]">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[12.5rem_minmax(0,1fr)_auto] lg:gap-14">
              {/* Left Column: Angled Book Cover */}
              <div
                aria-hidden="true"
                className="relative mx-auto flex h-48 w-36 items-center justify-center lg:mx-0"
              >
                {/* Radiant Glow Behind Book */}
                <div className="pointer-events-none absolute -left-12 -top-12 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(221,43,76,0.3),transparent)]" />

                {/* Angled Book Stack */}
                <div className="relative h-[13rem] w-[9.375rem]">
                  {/* Underlay page */}
                  <div className="absolute left-3 top-0 h-full w-full rotate-6 rounded-r-lg bg-[#E9E9EC] opacity-80 shadow-md" />
                  {/* Front Cover */}
                  <div className="absolute left-0 top-0 h-full w-full -rotate-3 overflow-hidden rounded-r-lg shadow-[0_1.875rem_3.125rem_-1.125rem_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.16)]">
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

                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-[2.25rem]">
                  {title}
                </h3>

                <p className="mt-3.5 max-w-[35rem] font-sans text-sm leading-relaxed text-white/75 sm:text-base">
                  {description}
                </p>
              </div>

              {/* Right Column: Actions */}
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col shrink-0">
                <Link
                  href={primaryCta.href}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 font-sans text-xs font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href={secondaryCta.href}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 font-sans text-xs font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10"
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
