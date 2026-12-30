import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { homeResultsContent } from "@/data/home";

/** Three customer results under the homepage hero, each linking to its case study. */
export function HomeResults() {
  const { eyebrow, title, readLabel, allLink, items } = homeResultsContent;

  return (
    <section aria-labelledby="results-title" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-240 px-5 sm:px-10 lg:max-w-360 lg:px-20">
        <Reveal className="sm:flex sm:items-end sm:justify-between sm:gap-10">
          <div>
            <Eyebrow dashes="start">{eyebrow}</Eyebrow>
            <h2 id="results-title" className="heading-section mt-4 text-ink">
              {title}
            </h2>
          </div>
          <Link
            href={allLink.href}
            className="mt-3 inline-flex min-h-11 flex-none items-center gap-2 text-base font-semibold text-brand underline-offset-4 hover:underline sm:mt-0"
          >
            {allLink.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>

        <ul className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {items.map((item, index) => (
            <li key={item.href}>
              <Reveal delay={index * 80} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-3xl bg-mist p-6 transition duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_1.5rem_2.5rem_-1.75rem_rgba(10,10,11,0.4)] sm:p-8"
                >
                  <span className="text-sm font-medium text-sky-deep">{item.sector}</span>
                  <span className="mt-6 font-display text-5xl leading-none font-semibold tracking-[-0.03em] text-ink">
                    {item.value}
                  </span>
                  <span className="mt-2.5 text-lg font-semibold text-ink">{item.label}</span>
                  <span className="mt-3 text-base leading-[1.6] text-body">{item.description}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-base font-semibold text-brand">
                    {readLabel}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
