import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { founderAboutContent } from "@/data/home";

import { FounderBio } from "./FounderBio";

/**
 * About the founder section on the homepage (About.dc.html on desktop, HomeR.dc.html on mobile).
 * Portrait in a blue gradient frame, then name, role, bio, credentials and a booking button.
 * On desktop the text column is as tall as the photo until the visitor opens Read more.
 * Text comes from founderAboutContent in src/data/home.ts.
 */
export function FounderAbout() {
  const { eyebrow, name, role, bio, readMoreLabel, readLessLabel, photo, credentials, ctaLabel } =
    founderAboutContent;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-linear-to-b from-surface to-white py-14 sm:py-20 lg:py-20"
    >
      <div
        className={
          "mx-auto max-w-240 px-5 sm:px-10 lg:grid lg:max-w-360 lg:grid-cols-[26.25rem_minmax(0,1fr)] " +
          "lg:items-start lg:gap-24 lg:px-20"
        }
      >
        {/* On phones the eyebrow sits above the photo, on desktop beside it */}
        <Eyebrow dashes="start" className="lg:hidden">
          {eyebrow}
        </Eyebrow>

        <Reveal className="mt-5 lg:mt-0">
          <div className="rounded-3xl bg-linear-150 from-sky-soft via-sky to-sky-soft p-0.75 shadow-[0_2.5rem_4.375rem_-2.5rem_rgba(10,10,14,0.5)] lg:rounded-[1.875rem]">
            <div className="aspect-[4/4.4] overflow-hidden rounded-[1.3125rem] bg-line lg:aspect-auto lg:h-120 lg:rounded-[1.6875rem]">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 26rem, (min-width: 640px) 60rem, 100vw"
                className="size-full object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:flex lg:min-h-121.5 lg:flex-col">
          <div className="hidden lg:block">
            <Eyebrow dashes="start">{eyebrow}</Eyebrow>
          </div>
          <h2
            id="about-title"
            className="mt-6 font-display text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.01em] text-ink sm:text-[2.5rem] lg:mt-5 lg:text-[3.25rem] lg:leading-[1.1] lg:tracking-[-0.02em]"
          >
            {name.lead} <span className="text-brand">{name.highlight}</span>
          </h2>
          <p className="mt-1.5 text-base font-medium text-body lg:mt-2.5 lg:text-lg">{role}</p>
          <FounderBio paragraphs={bio} readMoreLabel={readMoreLabel} readLessLabel={readLessLabel} />

          <ul className="mt-4.5 flex flex-wrap gap-2.5 lg:mt-4 lg:gap-3">
            {credentials.map((credential) => (
              <li
                key={credential}
                className="inline-flex h-9 items-center rounded-full px-4 font-mono text-xs font-medium tracking-[0.06em] text-sky-deep uppercase shadow-[inset_0_0_0_0.09375rem_var(--color-sky-soft)]"
              >
                {credential}
              </li>
            ))}
          </ul>

          <div className="mt-5.5 lg:mt-auto lg:pt-5">
            <ButtonLink href={siteConfig.bookDemoHref} withArrow shape="pill">
              {ctaLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
