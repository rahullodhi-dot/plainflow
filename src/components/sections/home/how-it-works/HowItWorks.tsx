import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { howItWorksContent } from "@/data/home";
import { cn } from "@/lib/utils";

import { HowItWorksInteractive } from "./HowItWorksInteractive";

/**
 * How it works: a dark section showing the three steps from tangled data to trusted numbers.
 *
 * Desktop follows HowItWorks.dc.html: steps on the left, an animated product panel on the
 * right. Phones and tablets follow HomeR.dc.html: tabs with a simple panel underneath.
 * The heading and button render on the server; only the step player is a client component.
 * All text and numbers come from howItWorksContent in src/data/home.ts.
 *
 * `bare` drops the dark background on desktop. The homepage uses it inside the scroll zoom,
 * where a separate layer fades the dark background in behind the section.
 */
export function HowItWorks({ bare = false }: { bare?: boolean }) {
  const content = howItWorksContent;

  const intro = (
    <>
      <Reveal>
        <Eyebrow dashes="start" className="text-white/70" dashClassName="bg-brand-bright">
          {content.eyebrow}
        </Eyebrow>
      </Reveal>
      <Reveal delay={100}>
        <h2
          id="how-it-works-title"
          className="mt-3.5 text-[1.75rem] leading-[1.28] font-semibold tracking-[-0.01em] text-balance text-white sm:text-[2.5rem] lg:text-wrap lg:mt-5 lg:text-[2.625rem] lg:leading-[1.2] lg:tracking-[-0.015em]"
        >
          {content.title.lead}{" "}
          <span className="inline-block rounded-[0.2em] bg-brand px-[0.22em] pb-[0.06em] shadow-[0_0.625rem_1.625rem_-0.5rem_rgba(179,18,30,0.7),inset_0_0.0625rem_0_rgba(255,255,255,0.25)]">
            {content.title.highlight}
          </span>{" "}
          {content.title.end}
        </h2>
      </Reveal>
    </>
  );

  const cta = (
    <Reveal delay={400} className="mt-6.5">
      <ButtonLink href={siteConfig.bookDemoHref} shape="pill" size="md" withArrow className="h-12.5">
        Book a demo
      </ButtonLink>
    </Reveal>
  );

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className={cn(
        "relative scroll-mt-18 overflow-hidden px-5 py-14 text-white sm:px-10 sm:py-20 lg:h-[48.75rem] lg:px-20 lg:pt-24 lg:pb-0 " +
        // Near-black with soft brand red light from the top right and bottom left corners
        "bg-[radial-gradient(55%_60%_at_100%_0%,rgba(139,0,13,0.34),rgba(139,0,13,0)_70%),radial-gradient(50%_60%_at_0%_100%,rgba(139,0,13,0.24),rgba(78,159,216,0)_70%),linear-gradient(180deg,#0A0A0E,#0C0C12)]",
        bare && "lg:bg-none",
      )}
    >
      <div className="mx-auto max-w-240 lg:max-w-none">
        <HowItWorksInteractive content={content} intro={intro} cta={cta} />
      </div>
    </section>
  );
}
