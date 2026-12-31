import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/config/site";
import { heroContent, heroDashboard, heroOutcomes, heroProof, heroSources } from "@/data/home";

import { HeroLaptop } from "./hero-laptop/HeroLaptop";
import { HeroFlowDiagram } from "./HeroFlowDiagram";
import { HeroProofStrip } from "./HeroProofStrip";
import { HeroWaves } from "./HeroWaves";

/**
 * Homepage hero: eyebrow, the page's single h1, supporting text and calls to action.
 *
 * Desktop (1024px and up) follows Hero.dc.html: centred text over animated wave lines,
 * with the animated laptop diagram below.
 * Mobile and tablet follow HomeR.dc.html: a dotted background, two buttons and a
 * simpler static diagram. Both visuals read the same data from src/data/home.ts.
 */
export function Hero() {
  const { eyebrow, title, description, secondaryCta } = heroContent;

  return (
    <section
      aria-labelledby="hero-title"
      className={
        // Phones read left aligned like an editorial page; tablet and desktop are centred
        "relative overflow-hidden px-5 pt-10 pb-2 text-left sm:px-10 sm:pt-14 sm:text-center lg:overflow-visible " +
        // Desktop height is the 872px design scaled by --hero-fit, so the page below follows directly
        "lg:h-[calc(54.5rem*var(--hero-fit))] lg:px-20 lg:pt-0 lg:pb-0"
      }
    >
      {/* Mobile and tablet background: soft blue dot grid that fades out at the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(rgba(78,159,216,0.34)_1px,transparent_1.2px)] bg-size-[1.375rem_1.375rem] mask-[radial-gradient(70%_55%_at_50%_70%,#000,transparent)] lg:hidden"
      />

      {/* Desktop background */}
      <HeroWaves />

      {/* On desktop the whole column shrinks from the top centre to fit the screen */}
      <div className="relative flex flex-col items-start sm:items-center lg:origin-top lg:scale-(--hero-fit) lg:pt-5">
        <Eyebrow
          dashes="both"
          dashClassName="hidden lg:block"
          // Divided by --hero-fit, so the label keeps its size when the hero shrinks on short screens
          className={
            "animate-fade-up leading-[1.6] max-[389px]:tracking-[0.05em] min-[390px]:text-label sm:justify-center sm:text-sm " +
            "lg:text-[calc(var(--text-sm)/var(--hero-fit))]"
          }
        >
          {/* Phones only: one short dash before the label, like the other section eyebrows */}
          <span aria-hidden="true" className="mr-2.5 inline-block h-[0.09375rem] w-4 bg-sky align-middle min-[390px]:mr-3 min-[390px]:w-6 sm:hidden" />
          {eyebrow}
        </Eyebrow>

        <h1
          id="hero-title"
          className="heading-home mt-4 animate-fade-up text-ink [animation-delay:120ms] lg:animate-none"
        >
          {/*
            Desktop entrance: the line rises from behind a mask.
            The extra bottom padding keeps descenders from being clipped by the mask.
          */}
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span className="block lg:animate-line-rise lg:[animation-delay:350ms]">
              {title.lead} <span className="block text-brand">{title.highlight}</span>
            </span>
          </span>
        </h1>

        <p
          className={
            "mt-5 max-w-140 animate-fade-up text-base leading-[1.65] text-body [animation-delay:220ms] sm:mx-auto sm:mt-4 sm:text-lg sm:leading-[1.6] " +
            // Never under 16px, however far the hero shrinks. The box keeps a fixed height: a third
            // line uses the empty space above the laptop, so nothing below it moves.
            "lg:mt-3 lg:h-13 text-balance lg:max-w-290 lg:animate-fade-up lg:text-[max(1.125rem,calc(var(--text-base)/var(--hero-fit)))] lg:leading-[1.45] lg:[animation-delay:900ms]"
          }
        >
          {description}
        </p>

        {/* On desktop the laptop mockup takes the place of these buttons */}
        <div className="mt-7 flex w-full animate-fade-up flex-col items-stretch gap-3 [animation-delay:320ms] sm:flex-row sm:justify-center lg:hidden">
          <ButtonLink href={siteConfig.bookDemoHref} withArrow>
            Book a demo
          </ButtonLink>
          <ButtonLink href={secondaryCta.href} variant="secondary">
            {secondaryCta.label}
          </ButtonLink>
        </div>

        {/* Mobile and tablet visual */}
        <HeroFlowDiagram
          sources={heroSources}
          outcomes={heroOutcomes}
          dashboard={heroDashboard}
          label={heroContent.diagramLabel}
          className="lg:hidden"
        />

        {/* Desktop visual. It spans the full 1440 design width, wider than the padded column. */}
        <HeroLaptop
          sources={heroSources}
          outcomes={heroOutcomes}
          dashboard={heroDashboard}
          label={heroContent.diagramLabel}
          className="mt-1 hidden flex-none lg:block"
        />

        {/* Sits slightly over the bottom of the laptop canvas on desktop, as in the prototype */}
        <HeroProofStrip content={heroProof} className="mt-10 sm:mt-14 lg:-mt-3.5" />
      </div>
    </section>
  );
}
