import Image from "next/image";
import { ArrowRight, Clock, Download, FileText, Layers } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import type { CfoGuidesPageContent } from "@/types";

interface FeaturedFieldGuideProps {
  featured: CfoGuidesPageContent["featured"];
  onOpenGuide: () => void;
}

/**
 * Featured Field Guide spotlight card.
 *
 * Sourced directly from CFOGuides.dc.html:
 * Large high-contrast card with radial red glow, 3D floating book mockup,
 * metadata pills, and instant read/download action triggers.
 */
export function FeaturedFieldGuide({
  featured,
  onOpenGuide,
}: FeaturedFieldGuideProps) {
  const {
    badge,
    title,
    description,
    edition,
    format,
    sectionsCount,
    coverImage,
    primaryCta,
    secondaryCta,
  } = featured;

  return (
    <section className="bg-white px-5 pt-0 pb-20 sm:px-8 sm:pb-24 lg:px-20 lg:pb-28">
      <div className="mx-auto max-w-[90rem]">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[1.75rem] p-8 text-white shadow-2xl sm:p-12 lg:p-16"
            style={{
              background:
                "radial-gradient(60% 100% at 75% 0%, rgba(139,0,13,0.55), rgba(139,0,13,0) 70%), radial-gradient(50% 80% at 0% 100%, rgba(78,159,216,0.18), rgba(78,159,216,0) 70%), linear-gradient(160deg, #0C0C12, #050507)",
            }}
          >
            {/* Top subtle highlight line */}
            <div
              aria-hidden="true"
              className="absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
            />

            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-16">
              {/* Left Column: Copy & Actions */}
              <div>
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-2 font-mono text-xs font-medium tracking-[0.08em] text-white uppercase backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-brand-bright"
                  />
                  <span>{badge}</span>
                </span>

                <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-0.015em] text-white sm:text-4xl lg:text-[2.25rem] lg:leading-[1.25]">
                  {title}
                </h2>

                <p className="mt-5 max-w-[32.5rem] font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                  {description}
                </p>

                {/* Metadata icons */}
                <div className="mt-7 flex flex-wrap items-center gap-6 text-sm text-white/70">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-sky-soft" />
                    <span>{edition}</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-sky-soft" />
                    <span>{format}</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Layers className="h-4 w-4 text-sky-soft" />
                    <span>{sectionsCount}</span>
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenGuide}
                    className="group inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-brand px-6 font-sans text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-bright hover:shadow-xl"
                  >
                    <span>{primaryCta.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenGuide}
                    className="inline-flex h-13 cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-transparent px-6 font-sans text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
                  >
                    <Download className="h-4 w-4" />
                    <span>{secondaryCta.label}</span>
                  </button>
                </div>
              </div>

              {/* Right Column: 3D Floating Book Mockup */}
              <div
                aria-hidden="true"
                className="relative hidden h-[26rem] items-center justify-center lg:flex"
              >
                <div className="relative h-[24rem] w-[18rem] transition-transform duration-700 hover:scale-105">
                  {/* Underneath page shadow layers */}
                  <div className="absolute inset-0 translate-x-6 translate-y-4 rotate-[4deg] rounded-r-xl rounded-l-xs bg-[#E9E9EC] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]" />
                  <div className="absolute inset-0 translate-x-3 translate-y-2 rotate-[2deg] rounded-r-xl rounded-l-xs bg-[#F7F7F8]" />

                  {/* Main cover layer */}
                  <div className="absolute inset-0 overflow-hidden rounded-r-xl rounded-l-xs bg-[#0C0C12] shadow-[inset_6px_0_10px_-4px_rgba(0,0,0,0.5),inset_0_0_0_1px_rgba(255,255,255,0.2),0_40px_80px_-24px_rgba(0,0,0,0.8)]">
                    <Image
                      src={coverImage}
                      alt={title}
                      fill
                      className="object-cover object-top"
                    />
                    {/* Spine gradient shadow */}
                    <div className="absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-black/60 to-transparent" />
                    {/* Book surface shine */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
