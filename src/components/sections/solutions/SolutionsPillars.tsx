import { Check, ChevronRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { PlayOnceInView } from "@/components/ui/PlayOnceInView";
import { Reveal } from "@/components/ui/Reveal";
import type { SolutionsPageContent } from "@/types";

interface SolutionsPillarsProps {
  pillars: SolutionsPageContent["pillars"];
}

const CHIP_POSITIONS = [
  "left-[7%] top-[16%] sm:left-[6%] sm:top-[10%] lg:left-[7%] lg:top-[16%]",
  "left-[33%] top-[30%] sm:left-[35%] sm:top-[38%] lg:left-[33%] lg:top-[30%]",
  "left-[58%] top-[13%] sm:left-auto sm:right-[5%] sm:top-[12%] lg:left-[58%] lg:right-auto lg:top-[13%]",
  "left-[12%] top-[62%] sm:left-[5%] sm:top-[44%] lg:left-[12%] lg:top-[62%]",
  "left-[36%] top-[67%] sm:left-[12%] sm:top-[72%] lg:left-[36%] lg:top-[67%]",
  "right-[6%] top-[55%] sm:left-auto sm:right-[6%] sm:top-[62%] lg:left-[67%] lg:right-auto lg:top-[55%]",
] as const;

const CHIP_DELAYS = [
  "[animation-delay:0s] [animation-duration:6s]",
  "[animation-delay:-2s] [animation-duration:7s]",
  "[animation-delay:-4s] [animation-duration:6s]",
  "[animation-delay:-4s] [animation-duration:6s]",
  "[animation-delay:-2s] [animation-duration:7s]",
  "[animation-delay:0s] [animation-duration:6s]",
] as const;

const AUTOMATE_DELAYS = [
  "[animation-delay:4.3s]",
  "[animation-delay:5.1s]",
  "[animation-delay:5.9s]",
] as const;

const CONTROL_BADGE_DELAYS = [
  "[animation-delay:8.3s]",
  "[animation-delay:9.1s]",
  "[animation-delay:9.9s]",
] as const;

const CONTROL_PATH_DELAYS = [
  "[animation-delay:8.5s]",
  "[animation-delay:9.3s]",
  "[animation-delay:10.1s]",
] as const;

/**
 * "How Plainflow works." section on /product-and-solutions.
 *
 * Renders the 3-step workflow (Understand, Automate, Control) with an animated
 * sequence that plays once, when the steps scroll on screen, and then stays finished: pulsing step nodes, glowing horizontal/vertical connectors, and
 * three miniature visual cards (scanner over sources, progress bars, verified checks).
 */
export function SolutionsPillars({ pillars }: SolutionsPillarsProps) {
  return (
    <section
      id="how"
      className="relative overflow-hidden contain-paint bg-ink py-14 text-white lg:py-[4.5rem]"
    >
      {/* Ambient radial glow on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-90 -left-65 hidden h-[56.25rem] w-[56.25rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.45),transparent)] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <Reveal>
          <div>
            <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-soft">
              {pillars.eyebrow}
            </Eyebrow>

            <h2 className="heading-section mt-3.5 text-white lg:mt-4.5">
              {pillars.title.lead}
              <span className="text-brand-bright">{pillars.title.highlight}</span>
            </h2>

            <p className="mt-2.5 font-sans text-base leading-[1.6] text-white/72 lg:mt-3.5 lg:text-[1.125rem]">
              {pillars.description}
            </p>
          </div>
        </Reveal>

        <PlayOnceInView>
          <ol className="relative mt-8 grid list-none grid-cols-1 gap-0 p-0 sm:mt-12 sm:grid-cols-3 sm:gap-7 lg:mt-13 lg:gap-14">
            {pillars.items.map((item, index) => {
              const isLast = index === pillars.items.length - 1;
              const stepDelay =
                index === 1
                  ? "[animation-delay:4s]"
                  : index === 2
                    ? "[animation-delay:8s]"
                    : "";

              return (
                <li
                  key={item.step}
                  className={
                    isLast
                      ? "relative grid min-w-0 grid-cols-[3rem_minmax(0,1fr)] gap-4 sm:block"
                      : "relative grid min-w-0 grid-cols-[3rem_minmax(0,1fr)] gap-4 pb-9 sm:block sm:pb-0"
                  }
                >
                  {/* Step number, centred over its card from tablet up, and the line to the next number */}
                  <div className="relative h-auto sm:h-14">
                    <span
                      className={`relative z-10 flex size-11 items-center justify-center rounded-full border border-sky-soft/40 bg-ink font-mono text-label font-medium text-sky-soft after:pointer-events-none after:absolute after:-inset-px after:rounded-full after:border-[0.09375rem] after:border-brand-bright after:opacity-0 sm:mx-auto sm:size-14 sm:text-sm motion-safe:animate-[hpN_12s_linear_both] motion-safe:after:animate-[hpR_12s_var(--ease-out-expo)_both] ${stepDelay} ${
                        index === 1
                          ? "motion-safe:after:[animation-delay:4s]"
                          : index === 2
                            ? "motion-safe:after:[animation-delay:8s]"
                            : ""
                      }`}
                    >
                      {item.step}
                    </span>

                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute top-13 -bottom-7 left-[1.375rem] w-px bg-brand-bright/45 sm:top-7 sm:right-[calc(-50%+0.75rem)] sm:bottom-auto sm:left-[calc(50%+2.5rem)] sm:h-px sm:w-auto lg:right-[calc(-50%-1rem)]"
                      >
                        {/* Animated gradient fill */}
                        <i
                          className={`absolute inset-x-[-0.03125rem] inset-y-0 origin-top bg-gradient-to-b from-brand to-brand-bright sm:inset-x-0 sm:inset-y-[-0.03125rem] sm:origin-left sm:bg-gradient-to-r motion-safe:animate-[hpFy_12s_var(--ease-in-out-cubic)_both] sm:motion-safe:animate-[hpF_12s_var(--ease-in-out-cubic)_both] ${stepDelay}`}
                        />
                        {/* Glowing traveling pulse dot */}
                        <b
                          className={`absolute top-0 -left-[0.21875rem] size-2 rounded-full bg-white opacity-0 shadow-[0_0_0_0.25rem_rgba(221,43,76,0.35),0_0_1.375rem_0.375rem_rgba(221,43,76,0.7)] sm:-top-[0.21875rem] sm:left-0 motion-safe:animate-[hpCy_12s_var(--ease-in-out-cubic)_both] sm:motion-safe:animate-[hpC_12s_var(--ease-in-out-cubic)_both] ${stepDelay}`}
                        />
                        {/* Arrowhead on tablet & desktop. Its tip sits exactly on the end of the line, so the two read as one arrow */}
                        <span className="hidden sm:absolute sm:top-1/2 sm:-right-[0.3125rem] sm:block sm:-translate-y-1/2 sm:text-brand-bright">
                          <ChevronRight className="block size-4" />
                        </span>
                      </span>
                    )}
                  </div>

                  {/* Animated visual card + text */}
                  <div>
                    {/* Miniature visual stage */}
                    <div
                      aria-hidden="true"
                      className="relative mb-5 h-[8.75rem] overflow-hidden rounded-[1.125rem] bg-white/[0.04] shadow-[inset_0_0_0_0.0625rem_rgba(169,203,234,0.16)] sm:my-7 sm:h-[9.375rem]"
                    >
                      {index === 0 && (
                        <>
                          <span className="absolute inset-y-0 left-0 w-[34%] -translate-x-[101%] border-r-[0.09375rem] border-brand-bright bg-gradient-to-r from-brand-bright/0 to-brand-bright/22 motion-safe:animate-[hpS_12s_cubic-bezier(0.45,0,0.55,1)_both]" />
                          {pillars.understandChips.map((chip, chipIdx) => (
                            <span
                              key={chip}
                              className={`absolute rounded-full bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium leading-[1.3] text-white/85 shadow-[inset_0_0_0_0.0625rem_rgba(169,203,234,0.24)] sm:px-2.5 sm:py-1.25 lg:px-3.25 lg:py-1.75 lg:text-label motion-safe:animate-[hpD_ease-in-out_2_alternate_both] ${CHIP_POSITIONS[chipIdx] ?? ""} ${CHIP_DELAYS[chipIdx] ?? ""}`}
                            >
                              {chip}
                            </span>
                          ))}
                        </>
                      )}

                      {index === 1 && (
                        <div className="flex h-full flex-col justify-between p-5 sm:px-4 sm:py-5.5 lg:p-6">
                          {pillars.automateRows.map((rowLabel, rowIdx) => (
                            <div
                              key={rowLabel}
                              className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-2.5 lg:grid-cols-[5.25rem_minmax(0,1fr)] lg:gap-3.5"
                            >
                              <span className="text-label font-medium text-white/85 lg:text-sm">
                                {rowLabel}
                              </span>
                              <span className="block h-2 overflow-hidden rounded-full bg-white/[0.08]">
                                <span
                                  className={`block h-full origin-left rounded-full bg-gradient-to-r from-sky-soft to-sky motion-safe:animate-[hpU_12s_var(--ease-out-expo)_both] ${AUTOMATE_DELAYS[rowIdx] ?? ""}`}
                                />
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {index === 2 && (
                        <div className="flex h-full flex-col justify-between p-5 sm:px-4 sm:py-5.5 lg:px-6 lg:py-5.5">
                          {pillars.controlChecks.map((checkLabel, checkIdx) => (
                            <div
                              key={checkLabel}
                              className="flex items-center gap-2.5 text-label font-medium text-white/85 lg:gap-3 lg:text-sm"
                            >
                              <span
                                className={`flex size-6.5 flex-none items-center justify-center rounded-full bg-success text-white motion-safe:animate-[hpK_12s_cubic-bezier(0.34,1.56,0.64,1)_both] ${CONTROL_BADGE_DELAYS[checkIdx] ?? ""}`}
                              >
                                <Check
                                  pathLength={1}
                                  className={`size-3.5 stroke-[3] [stroke-dasharray:1] motion-safe:animate-[hpP_12s_ease_both] ${CONTROL_PATH_DELAYS[checkIdx] ?? ""}`}
                                />
                              </span>
                              <span>{checkLabel}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <h3 className="heading-card text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 font-sans text-base font-semibold leading-[1.5] text-white">
                      {item.lead}
                    </p>
                    <p className="mt-2 font-sans text-base leading-[1.6] text-white/66">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </PlayOnceInView>
      </div>
    </section>
  );
}
