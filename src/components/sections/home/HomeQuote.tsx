import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { homeQuoteContent } from "@/data/home";

/** One customer quote on the homepage, between Why Plainflow and the founder video. */
export function HomeQuote() {
  const { quote, role, sector, link } = homeQuoteContent;

  return (
    <section aria-label={`${role}, ${sector}`} className="bg-mist py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-240 px-5 sm:px-10 lg:max-w-360 lg:px-20">
        <Reveal>
          <figure>
            <span aria-hidden="true" className="block h-0.5 w-10 bg-brand" />
            <blockquote className="heading-section mt-7 max-w-265 text-ink">“{quote}”</blockquote>
            <figcaption className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-base text-body">
                <strong className="font-semibold text-ink">{role}</strong>, {sector}
              </span>
              <Link
                href={link.href}
                className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-brand underline-offset-4 hover:underline"
              >
                {link.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
