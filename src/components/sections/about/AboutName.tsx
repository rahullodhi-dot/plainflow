import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import type { NameBandContent } from "@/types";

/**
 * Dark blue band that explains the name ("Plain first. Then flow."), over flowing lines.
 * Sits on the About page after the story. Text comes from aboutContent.name in src/data/about.ts.
 */
export function AboutName({ content }: { content: NameBandContent }) {
  const { eyebrow, titleLines, meanings, image } = content;

  return (
    <section aria-labelledby="name-band-title" className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="relative flex min-h-120 flex-col overflow-hidden rounded-[1.375rem] bg-[#0B2341] p-7 text-white sm:p-10 lg:rounded-[1.75rem] lg:px-16 lg:pt-15 lg:pb-14">
            <Image src={image} alt="" fill sizes="(min-width: 1440px) 80rem, 100vw" className="object-cover object-right" />
            {/* Keeps the text readable where the lines run behind it on small screens */}
            <div aria-hidden="true" className="absolute inset-0 bg-[#0B2341]/60 lg:hidden" />

            <div className="relative flex flex-1 flex-col">
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-sky-soft uppercase">{eyebrow}</p>
              <h2
                id="name-band-title"
                className="heading-section mt-4.5"
              >
                {titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>

              <div className="mt-auto grid gap-6 pt-10 sm:grid-cols-2 lg:max-w-150 lg:gap-10">
                {meanings.map((meaning) => (
                  <p
                    key={meaning.word}
                    className="border-t border-sky-soft/35 pt-4 text-base leading-[1.6] text-white/82"
                  >
                    <strong className="font-semibold text-white">{meaning.word}</strong> {meaning.text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
