import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { SolutionsPageContent } from "@/types";

interface SolutionsPillarsProps {
  pillars: SolutionsPageContent["pillars"];
}

/**
 * Solutions Pillars section ("Behind every use case").
 *
 * Sourced directly from Solutions.dc.html (.hw grid):
 * Explains foundational methodology: 01 Plain (Understand), 02 Flow (Automate), 03 Yours (Own).
 * Features radiant bottom glow, bold typography, and 3-card grid with hover lifts.
 */
export function SolutionsPillars({ pillars }: SolutionsPillarsProps) {
  return (
    <section className="relative overflow-hidden contain-paint bg-ink py-20 text-white sm:py-24 lg:py-[6.5rem]">
      {/* Radiant ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-72 -left-48 h-[56rem] w-[56rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.5),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-soft">
                {pillars.eyebrow}
              </Eyebrow>

              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl lg:mt-4.5 lg:text-[3rem] lg:leading-[1.1]">
                Plain is understanding.
                <br />
                <span className="text-brand-bright">Flow is action.</span>
              </h2>
            </div>

            <p className="max-w-[25rem] font-sans text-base leading-relaxed text-white/75 sm:text-[1.0625rem]">
              {pillars.description}
            </p>
          </div>
        </Reveal>

        {/* 3 Pillars Grid (.hw) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-3 lg:gap-6">
          {pillars.items.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 100}>
              <div className="group relative h-full rounded-[1.375rem] border border-sky-soft/20 bg-white/[0.05] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-sky-soft/40 hover:bg-white/[0.09] sm:p-8">
                <p className="font-mono text-xs font-medium tracking-[0.08em] text-sky-soft uppercase">
                  {item.step}
                </p>

                <h3
                  className={`mt-3 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-[2rem] ${
                    item.highlight ? "text-brand-bright" : "text-white"
                  }`}
                >
                  {item.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-white/70 sm:text-[0.96875rem]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
