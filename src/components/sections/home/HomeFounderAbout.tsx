import Image from "next/image";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeFounderAboutContent } from "@/types";

/** Short founder introduction on the homepage, below the founder video. */
export function HomeFounderAbout({ content }: { content: HomeFounderAboutContent }) {
  return (
    <section className="border-t border-sky-soft/50 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[90rem] grid-cols-1 items-stretch gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-20">
        <Reveal delay={100} className="mx-auto w-full max-w-[35rem] lg:mx-0 lg:max-w-none">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border-[0.1875rem] border-sky/60 bg-panel shadow-[0_1.5rem_3.5rem_-2rem_rgba(10,10,11,0.42)]">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              sizes="(min-width: 1024px) 38rem, (min-width: 640px) 30rem, 90vw"
              className="object-cover object-[50%_28%]"
            />
          </div>
        </Reveal>

        <Reveal className="flex flex-col justify-center">
          <div className="max-w-[48rem]">
            <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
              {content.eyebrow}
            </Eyebrow>
            <h2 className="mt-4 font-display text-[2.25rem] font-semibold tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              <span>{content.name.lead} </span>
              <span className="text-brand">{content.name.highlight}</span>
            </h2>
            <p className="mt-4 font-sans text-lg leading-[1.55] text-body lg:text-xl">
              {content.role}
            </p>
            <ul aria-label="Education and research" className="mt-6 flex flex-wrap gap-2.5">
              {content.credentials.map((credential) => (
                <li
                  key={credential}
                  className="rounded-full border border-sky/60 bg-white px-4 py-2 font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase"
                >
                  {credential}
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-4 text-justify font-sans text-base leading-[1.7] text-body sm:text-lg">
              {content.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ButtonLink href={content.href} withArrow className="mt-7">
              {content.readMoreLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
