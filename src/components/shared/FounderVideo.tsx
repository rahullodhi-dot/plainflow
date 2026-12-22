import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { founderVideoContent } from "@/data/home";

import { FounderVideoPlayer } from "./FounderVideoPlayer";
import { FounderNameText } from "@/components/shared/FounderNameText";

/**
 * Founder video section ("From the founder").
 *
 * Used on the homepage (after the case studies) and on the founder's page.
 * Features an animated video player card with glowing aura,
 * poster preview, and founder credentials.
 *
 * All text and metadata come from src/data/home.ts (founderVideoContent).
 */
export function FounderVideo({ linkFounder = true }: { linkFounder?: boolean }) {
  const { eyebrow, title, description, video, founder } = founderVideoContent;

  return (
    <section
      id="founder-video"
      className="relative overflow-hidden contain-paint bg-gradient-to-b from-white to-surface pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-[5.25rem] lg:pb-[6.25rem]"
    >
      {/* Top subtle dividing hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-line"
      />

      {/* Dotted texture background mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(78,159,216,0.34)_1px,transparent_1.2px)] [background-size:1.625rem_1.625rem] [mask-image:radial-gradient(60%_55%_at_50%_62%,#000,transparent)]"
      />

      {/* Phones and tablets: smaller, static glows behind the video */}
      <div aria-hidden="true" className="pointer-events-none absolute top-[45%] -left-24 size-72 rounded-full bg-brand/15 blur-3xl lg:hidden" />
      <div aria-hidden="true" className="pointer-events-none absolute top-[30%] -right-24 size-72 rounded-full bg-sky/25 blur-3xl lg:hidden" />

      {/* Ambient background glowing auras */}
      <div
        aria-hidden="true"
        className="animate-breathe pointer-events-none absolute left-1/4 top-1/3 hidden h-[26.25rem] w-[32.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[8rem] lg:block"
      />
      <div
        aria-hidden="true"
        className="animate-breathe pointer-events-none absolute right-1/4 top-1/2 hidden h-[26.25rem] w-[32.5rem] -translate-y-1/2 translate-x-1/2 rounded-full bg-sky-soft/40 blur-[8rem] [animation-delay:-4.5s] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 text-center sm:px-8 lg:px-20">
        <Reveal>
          <div className="mx-auto flex flex-col items-center">
            <Eyebrow dashes="both">{eyebrow}</Eyebrow>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl lg:mt-5 lg:text-[3rem] lg:leading-[1.2]">
              {title.lead}{" "}
              <span className="text-brand">{title.highlight}</span>
              {title.end}
            </h2>

            <p className="mt-4 max-w-160 font-sans text-base text-body sm:mt-5 sm:text-lg sm:leading-relaxed">
              <FounderNameText text={description} />
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <FounderVideoPlayer
            video={video}
            founder={founder}
            bookHref={siteConfig.bookDemoHref}
            linkFounder={linkFounder}
          />
        </Reveal>
      </div>
    </section>
  );
}
