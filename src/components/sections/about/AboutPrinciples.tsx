import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutPageContent } from "@/types";

interface AboutPrinciplesProps {
  principles: AboutPageContent["principles"];
}

export function AboutPrinciples({ principles }: AboutPrinciplesProps) {
  const { eyebrow, title, subtitle, items } = principles;

  return (
    <section className="bg-[#F7F7F8] py-20 sm:py-24 lg:py-28 border-t border-sky-soft/40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
              {eyebrow}
            </Eyebrow>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {title}
            </h2>

            <p className="mt-4 font-sans text-base leading-relaxed text-body sm:text-lg">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* 4 Core Principles (2x2 Grid) */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:gap-8">
          {items.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 80}>
              <div className="h-full rounded-[1.5rem] border border-sky-soft/60 bg-white p-7 sm:p-9 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_1.5rem_3.125rem_-1.25rem_rgba(10,10,14,0.12)]">
                <span className="font-mono text-2xl font-bold text-brand">
                  {item.number}
                </span>

                <h3 className="mt-4 font-display text-xl font-semibold text-ink sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-body sm:text-base">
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
