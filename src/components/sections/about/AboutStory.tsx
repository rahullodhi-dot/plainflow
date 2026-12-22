import Image from "next/image";
import Link from "next/link";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutPageContent } from "@/types";

interface AboutStoryProps {
  story: AboutPageContent["story"];
}

export function AboutStory({ story }: AboutStoryProps) {
  const { eyebrow, title, paragraphs, founderQuote, founder } = story;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-t border-sky-soft/40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Column: Narrative */}
          <Reveal>
            <div>
              <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
                {eyebrow}
              </Eyebrow>

              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                {title}
              </h2>

              <div className="mt-6 space-y-5 font-sans text-base leading-relaxed text-body sm:text-lg">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Founder Statement Card */}
          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-sky-soft/60 bg-gradient-to-b from-[#F7F7F8] to-[#F1F1F3] p-8 sm:p-10 shadow-sm">
              {/* Subtle ambient red radial glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl"
              />

              <div className="relative">
                <span className="font-display text-5xl font-bold text-brand leading-none select-none">
                  “
                </span>
                <p className="mt-2 font-display text-xl font-medium leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">
                  {founderQuote}
                </p>

                {/* Name and photo link to the founder's own page */}
                <Link
                  href={founder.profileHref}
                  className="group mt-8 flex items-center gap-4 border-t border-sky-soft/60 pt-6"
                >
                  <Image
                    src={founder.avatar}
                    alt={founder.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover object-[50%_20%] shadow-[0_0_0_2px_#fff,0_0_0_3px_#E4E4E7]"
                  />
                  <div>
                    <p className="font-sans text-base font-semibold text-ink transition-colors group-hover:text-brand">{founder.name}</p>
                    <p className="font-sans text-xs sm:text-sm text-muted">{founder.role}</p>
                  </div>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
