import { Fragment } from "react";

import { Reveal } from "@/components/ui/Reveal";
import type { NameBandContent } from "@/types";

/**
 * Blue gradient band that explains the name ("Plain first. Then flow.").
 * Sits on the About page after the story. Text comes from aboutContent.name in src/data/about.ts.
 */
export function AboutName({ content }: { content: NameBandContent }) {
  const { eyebrow, titleLines, description } = content;

  return (
    <section aria-labelledby="name-band-title" className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-240 px-5 sm:px-10 lg:max-w-360 lg:px-20">
        <Reveal>
          <div
            className={
              "grid gap-4 rounded-[1.375rem] bg-linear-135 from-sky-soft to-sky p-7 text-[#111111] " +
              "sm:p-10 lg:gap-5 lg:rounded-[1.75rem] lg:px-18 lg:py-16"
            }
          >
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.08em] uppercase">{eyebrow}</p>
              <h2
                id="name-band-title"
                className="mt-3.5 font-display text-[1.875rem] leading-[1.12] font-semibold tracking-[-0.02em] sm:text-4xl lg:mt-5 lg:text-[2.75rem] lg:leading-[1.12] lg:tracking-[-0.025em]"
              >
                {titleLines.map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 && <br className="hidden lg:inline" />}
                    {index > 0 && <span className="lg:hidden"> </span>}
                    {line}
                  </Fragment>
                ))}
              </h2>
            </div>
            <p className="max-w-160 text-base leading-[1.65] sm:text-[1.0625rem]">{description}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
