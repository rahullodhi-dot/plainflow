import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { advisoryBandContent } from "@/data/home";
import { newTabProps } from "@/lib/utils";

/**
 * Light banner for advisory firms, between the homepage questions and the closing call to
 * action. It stays light with a text link, so it does not compete with that section.
 */
export function AdvisoryBand() {
  const { title, description, ctaLabel } = advisoryBandContent;

  return (
    <section aria-labelledby="advisory-title" className="bg-white pb-14 sm:pb-20 lg:pb-14">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-20">
        <Reveal className="flex flex-col gap-4 rounded-3xl bg-mist p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <h2 id="advisory-title" className="heading-card text-ink">
              {title}
            </h2>
            <p className="mt-2 max-w-200 text-base leading-[1.6] text-body">{description}</p>
          </div>
          <Link
            href={siteConfig.bookDemoHref}
            {...newTabProps(siteConfig.bookDemoHref)}
            className="inline-flex min-h-11 flex-none items-center gap-2 text-base font-semibold text-brand underline-offset-4 hover:underline"
          >
            {ctaLabel} <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
