import Image from "next/image";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeFounderAboutContent } from "@/types";

/** Short founder introduction on the homepage, below the founder video. */
export function HomeFounderAbout({ content }: { content: HomeFounderAboutContent }) {
  return (
    <section className="bg-linear-to-b from-surface to-white py-12 sm:py-16 lg:py-12">
      <div className="mx-auto max-w-240 px-5 sm:px-10 lg:max-w-360 lg:px-20">
        <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark lg:hidden">
          {content.eyebrow}
        </Eyebrow>
        <div className="mt-5 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[35rem_minmax(0,1fr)] lg:gap-20">
        <Reveal delay={100} className="mx-auto w-full max-w-[35rem] lg:mx-0 lg:h-full lg:max-w-none">
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.5rem] border-[0.1875rem] border-sky/60 bg-panel shadow-[0_1.5rem_3.5rem_-2rem_rgba(10,10,14,0.5)] lg:aspect-auto lg:h-full lg:rounded-[1.875rem]">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              sizes="(min-width: 1024px) 38rem, (min-width: 640px) 30rem, 90vw"
              className="object-cover object-[50%_25%]"
            />
          </div>
        </Reveal>

        <Reveal className="flex flex-col justify-center">
          <div className="max-w-[48rem]">
            <Eyebrow dashes="start" dashClassName="bg-sky" className="hidden text-sky-dark lg:flex">
              {content.eyebrow}
            </Eyebrow>
            <h2 className="mt-6 font-display text-[1.75rem] leading-[1.28] font-semibold tracking-[-0.01em] text-ink sm:text-[2.5rem] lg:mt-5 lg:text-[3.5rem] lg:leading-[1.1]">
              <span>{content.name.lead} </span>
              <span className="text-brand">{content.name.highlight}</span>
            </h2>
            <p className="mt-1.5 font-sans text-base font-medium text-body lg:mt-3 lg:text-xl">
              {content.role}
            </p>
            <div className="mt-4 space-y-4 font-sans text-base leading-[1.6] text-body sm:text-[1.0625rem] lg:mt-7 lg:text-[1.3125rem] lg:leading-[1.7]">
              {content.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2.5 lg:mt-7 lg:gap-3">
              <ul aria-label="Education and research" className="flex flex-wrap gap-2.5">
                {content.credentials.map((credential) => (
                  <li
                    key={credential}
                    className="inline-flex h-9 items-center rounded-full px-4 font-mono text-xs font-medium tracking-[0.06em] text-sky-deep uppercase shadow-[inset_0_0_0_0.09375rem_var(--color-sky-soft)]"
                  >
                    {credential}
                  </li>
                ))}
              </ul>
              <ButtonLink href={content.href} withArrow shape="pill" size="sm">
                {content.readMoreLabel}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
