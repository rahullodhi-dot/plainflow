import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { SolutionsPageContent } from "@/types";

interface SolutionsPillarsProps {
  pillars: SolutionsPageContent["pillars"];
}

type PillarStep = SolutionsPageContent["pillars"]["items"][number];

/**
 * "How Plainflow Works" section on /product-and-solutions.
 *
 * The three steps are drawn as a workflow: numbered nodes joined by a line.
 * Tablet and desktop run left to right with an arrow between steps; phones run top to
 * bottom with the line down the left side.
 */
export function SolutionsPillars({ pillars }: SolutionsPillarsProps) {
  return (
    <section className="relative overflow-hidden contain-paint bg-ink py-16 text-white sm:py-24 lg:py-[6.5rem]">
      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <Eyebrow dashes="start" dashClassName="bg-brand-bright" className="text-sky-soft">
                {pillars.eyebrow}
              </Eyebrow>

              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl lg:mt-4.5 lg:text-[3rem] lg:leading-[1.1]">
                {pillars.title}
              </h2>
            </div>

            <p className="max-w-[25rem] font-sans text-base leading-relaxed text-white/75 sm:text-[1.0625rem]">
              {pillars.description}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <ol className="mt-12 grid grid-cols-1 sm:mt-16 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            {pillars.items.map((item, index) => (
              <WorkflowStep
                key={item.step}
                item={item}
                isLast={index === pillars.items.length - 1}
              />
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/** One step of the workflow: a numbered node, the connector to the next step, and the text. */
function WorkflowStep({ item, isLast }: { item: PillarStep; isLast: boolean }) {
  return (
    <li className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 sm:block">
      {/* Node and connector */}
      <div className="relative flex flex-col items-center sm:flex-row">
        <span className="relative z-10 flex size-12 flex-none items-center justify-center rounded-full border border-sky-soft/40 bg-ink font-mono text-sm font-medium text-sky-soft">
          {item.step}
        </span>

        {!isLast && (
          <>
            {/* Phones: a line down to the next node */}
            <span aria-hidden="true" className="w-px flex-1 bg-sky-soft/25 sm:hidden" />

            {/* Tablet and desktop: a line across to the next node, ending in an arrow */}
            <span
              aria-hidden="true"
              className="absolute top-1/2 right-[-1.5rem] left-14 hidden h-px -translate-y-1/2 bg-sky-soft/25 sm:block lg:right-[-2.5rem]"
            />
            <ArrowRight
              aria-hidden="true"
              className="absolute top-1/2 right-[-1.25rem] hidden size-4 -translate-y-1/2 text-brand-bright sm:block lg:right-[-2.25rem]"
            />
          </>
        )}
      </div>

      {/* Step text */}
      <div className={isLast ? "pt-2.5 sm:pt-6" : "pt-2.5 pb-10 sm:pt-6 sm:pb-0"}>
        <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-[1.75rem] lg:text-[2rem]">
          {item.title}
        </h3>
        <p className="mt-3 font-sans text-base font-semibold leading-snug text-white sm:text-[1.0625rem]">
          {item.lead}
        </p>
        <p className="mt-2 max-w-[22rem] font-sans text-sm leading-relaxed text-white/65 sm:text-[0.96875rem]">
          {item.description}
        </p>
      </div>
    </li>
  );
}
