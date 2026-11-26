import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutPageContent } from "@/types";

interface AboutHeroProps {
  hero: AboutPageContent["hero"];
}

export function AboutHero({ hero }: AboutHeroProps) {
  const { eyebrow, title, description, stats } = hero;

  return (
    <section className="relative overflow-hidden bg-white pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-28 lg:pb-28">
      {/* Radiant ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -right-32 h-[45rem] w-[45rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,0,13,0.12),transparent)]"
      />

      {/* Dotted texture background mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(78,159,216,0.25)_1px,transparent_1.2px)] [background-size:1.625rem_1.625rem] [mask-image:radial-gradient(55%_80%_at_10%_10%,#000,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal immediate>
            <div className="flex flex-col items-center">
              <Eyebrow dashes="both" dashClassName="bg-sky" className="text-sky-dark">
                {eyebrow}
              </Eyebrow>

              <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl lg:text-[4.25rem] lg:leading-[1.08]">
                <span>{title.lead}</span>{" "}
                <span className="text-brand">{title.highlight}</span>
              </h1>

              <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-body sm:text-lg sm:leading-relaxed">
                {description}
              </p>
            </div>
          </Reveal>

          {/* Key Metrics Row */}
          <Reveal immediate delay={100}>
            <div className="mt-12 grid grid-cols-1 gap-6 rounded-[1.5rem] border border-sky-soft/60 bg-[#F7F7F8] p-8 sm:grid-cols-3 sm:gap-8 lg:mt-16">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={idx > 0 ? "border-t border-sky-soft/40 pt-5 sm:border-t-0 sm:border-l sm:pl-8 sm:pt-0" : ""}
                >
                  <p className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                    {stat.value.includes("→") ? (
                      <>
                        Weeks <span className="text-brand">→</span> days
                      </>
                    ) : (
                      stat.value
                    )}
                  </p>
                  <p className="mt-2 font-mono text-xs font-medium tracking-[0.06em] uppercase text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
