import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { CaseStudiesPageContent } from "@/types";

interface CaseStudiesImpactProps {
  impact: CaseStudiesPageContent["impact"];
}

/**
 * "Impact at a glance" section on /case-studies, right under the hero.
 * Three oversized results: stacked rows on phones and tablets, three ruled columns on desktop.
 */
export function CaseStudiesImpact({ impact }: CaseStudiesImpactProps) {
  const { eyebrow, title, subtitle, stats } = impact;

  return (
    <section id="impact" className="bg-white pt-14 pb-12 lg:pt-26 lg:pb-22">
      <div className="mx-auto max-w-240 px-5 sm:px-10 lg:max-w-360 lg:px-20">
        <Reveal className="lg:flex lg:items-end lg:justify-between lg:gap-12">
          <div>
            <Eyebrow dashes="start">{eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-190 font-display text-[1.875rem] leading-[1.16] font-semibold tracking-[-0.02em] text-balance text-ink sm:text-[2.375rem] lg:mt-5 lg:text-[2.875rem] lg:leading-[1.12]">
              {title.lead} <span className="text-brand">{title.highlight}</span>
            </h2>
          </div>
          <p className="hidden max-w-95 text-base leading-[1.6] text-[#4A4A52] lg:block">{subtitle}</p>
        </Reveal>

        <Reveal
          delay={100}
          className="mt-7 grid divide-y divide-line border-t-2 border-ink lg:mt-13 lg:grid-cols-3 lg:divide-x lg:divide-y-0"
        >
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="py-6 lg:px-10 lg:pt-8.5 lg:pb-2 lg:first:pl-0 lg:last:pr-0"
            >
              <p
                className={cn(
                  "font-display text-[4.75rem] leading-none font-semibold tracking-[-0.05em] lg:text-[7rem]",
                  stat.isHighlighted ? "text-brand" : "text-ink",
                )}
              >
                {stat.value}
              </p>
              <p className="mt-3 text-lg font-semibold text-ink lg:mt-4.5 lg:text-[1.1875rem] lg:leading-[1.35]">
                {stat.label}
              </p>
              <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[#4A4A52] lg:mt-2">
                {stat.description}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
