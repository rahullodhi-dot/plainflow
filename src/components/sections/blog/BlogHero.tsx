import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogPageContent } from "@/types";

interface BlogHeroProps {
  hero: BlogPageContent["hero"];
}

/** Introductory heading for the /blog page. */
export function BlogHero({ hero }: BlogHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white px-5 pt-9 pb-7 sm:px-10 lg:px-20 lg:pt-16 lg:pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(78,159,216,0.34)_1px,transparent_1.2px)] [background-size:1.375rem_1.375rem] lg:[background-size:1.625rem_1.625rem] [mask-image:radial-gradient(60%_70%_at_0%_0%,#000,transparent)] lg:[mask-image:radial-gradient(55%_80%_at_0%_0%,#000,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[56.25rem]">
        <Reveal immediate>
          <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
            {hero.eyebrow}
          </Eyebrow>

          <h1 className="mt-[1.375rem] font-display text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.015em] text-ink sm:text-5xl lg:text-[4rem] lg:leading-[1.12] lg:tracking-[-0.02em]">
            {hero.title.lead} <span className="text-brand">{hero.title.highlight}</span>
          </h1>

          <p className="mt-4 max-w-[38.75rem] font-sans text-base leading-[1.6] text-body sm:text-[1.0625rem] lg:mt-6 lg:text-lg">
            {hero.description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
