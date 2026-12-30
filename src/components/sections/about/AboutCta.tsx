import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import type { AboutPageContent } from "@/types";
import { FounderNameText } from "@/components/shared/FounderNameText";
import { newTabProps } from "@/lib/utils";

interface AboutCtaProps {
  cta: AboutPageContent["cta"];
}

export function AboutCta({ cta }: AboutCtaProps) {
  const { eyebrow, title, description, buttonLabel } = cta;

  return (
    <section className="bg-white pb-20 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] p-10 sm:p-14 lg:p-20 text-center text-white bg-[radial-gradient(70%_120%_at_50%_0%,rgba(139,0,13,0.5),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] shadow-[0_3.125rem_6.25rem_-3.125rem_rgba(10,10,14,0.9),inset_0_0_0_1px_rgba(255,255,255,0.1)]">
            {/* Ambient background glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-3xl flex flex-col items-center">
              <Eyebrow dashes="both" dashClassName="bg-brand-bright" className="text-sky-soft">
                {eyebrow}
              </Eyebrow>

              <h2 className="heading-section mt-5 text-white">
                {title}
              </h2>

              <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                <FounderNameText text={description} />
              </p>

              <div className="mt-9">
                <Link
                  href={siteConfig.bookDemoHref}
                  {...newTabProps(siteConfig.bookDemoHref)}
                  className="inline-flex h-12 items-center gap-2.5 rounded-full bg-brand px-8 font-sans text-sm font-semibold text-white shadow-[0_1rem_2rem_-0.75rem_rgba(139,0,13,0.8)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_1.5rem_2.5rem_-0.75rem_rgba(139,0,13,0.9)]"
                >
                  <span>{buttonLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
