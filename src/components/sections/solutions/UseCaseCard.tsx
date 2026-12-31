import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { UseCaseItem } from "@/types";

interface UseCaseCardProps {
  useCase: UseCaseItem;
  index: number;
  /** Other use cases that belong with this one, already looked up by the page. */
  related: Pick<UseCaseItem, "id" | "title">[];
  messyPartLabel: string;
  relatedLabel: string;
}

/**
 * An individual use case deep-dive section on /product-and-solutions.
 *
 * Mirrors Solutions.dc.html & SolutionsR.dc.html:
 * - Alternates orientation on desktop: even indices image left, odd indices image right.
 * - Clean illustration frame on the same cool gray (mist) as the pictures with subtle hover zoom.
 * - Category eyebrow, headline, concise problem sentence, 3 checkmark bullets, and case study link.
 */
export function UseCaseCard({ useCase, index, related, messyPartLabel, relatedLabel }: UseCaseCardProps) {
  const isImageRight = index % 2 !== 0;

  const illustrationClasses = `group relative block aspect-[4/3.2] w-full overflow-hidden rounded-[1.25rem] bg-mist shadow-[0_2.5rem_4.375rem_-3rem_rgba(10,10,14,0.45),inset_0_0_0_0.0625rem_rgba(10,10,14,0.05)] sm:aspect-auto sm:h-full sm:min-h-[26.25rem] sm:rounded-[1.625rem] lg:h-[27.5rem] lg:min-h-0 ${
    isImageRight ? "sm:order-2" : "sm:order-1"
  }`;

  const illustrationImage = (
    <Image
      src={useCase.image}
      alt={useCase.imageAlt}
      width={useCase.imageWidth}
      height={useCase.imageHeight}
      sizes="(min-width: 1024px) 35rem, (min-width: 640px) 50vw, 100vw"
      className="h-full w-full object-contain transition-transform duration-1000 ease-out-expo group-hover:scale-[1.02]"
    />
  );

  return (
    <section
      id={useCase.id}
      className="scroll-mt-20 bg-white pt-12 pb-4 sm:scroll-mt-24 lg:scroll-mt-8 lg:pt-[6rem] lg:pb-0"
    >
      <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <Reveal>
          <div
            className={`grid grid-cols-1 items-center gap-6 sm:grid-cols-2 sm:gap-7 lg:gap-20 ${
              isImageRight
                ? "lg:grid-cols-[minmax(0,1fr)_35rem]"
                : "lg:grid-cols-[35rem_minmax(0,1fr)]"
            }`}
          >
            {/* Illustration Card */}
            {useCase.outcome ? (
              <Link
                href={useCase.outcome.linkHref}
                aria-label={`${useCase.title} — ${useCase.outcome.linkText}`}
                className={illustrationClasses}
              >
                {illustrationImage}
              </Link>
            ) : (
              <div className={illustrationClasses}>{illustrationImage}</div>
            )}

            {/* Structured Copy */}
            <div className={isImageRight ? "sm:order-1" : "sm:order-2"}>
              <Eyebrow dashes="start">{useCase.tag}</Eyebrow>

              <h2 className="heading-section-narrow mt-4 text-ink">
                {useCase.heading}
              </h2>

              <p className="mt-4.5 text-sm font-semibold text-ink lg:mt-5.5">{messyPartLabel}</p>
              <p className="mt-1 max-w-[32.5rem] font-sans text-base leading-[1.6] text-body lg:text-[1.125rem]">
                {useCase.description}
              </p>

              <ul className="mt-5 space-y-3 lg:mt-6.5">
                {useCase.steps.map((step) => (
                  <li
                    key={step}
                    className="flex items-center gap-3 font-sans text-base leading-[1.5] text-ink"
                  >
                    <Check
                      aria-hidden="true"
                      className="size-4 flex-none stroke-[2.6] text-success"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              {useCase.outcome && (
                <Link
                  href={useCase.outcome.linkHref}
                  className="group mt-5.5 inline-flex items-center gap-2.5 font-sans text-base font-semibold text-brand transition-colors hover:text-brand-hover lg:mt-7"
                >
                  <span>{useCase.outcome.linkText}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1.25"
                  />
                </Link>
              )}

              {/* Links to related use cases further up or down the page */}
              {related.length > 0 && (
                <p className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted">
                  <span>{relatedLabel}</span>
                  {related.map((item, itemIndex) => (
                    <span key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="font-medium text-sky-deep underline decoration-sky-soft underline-offset-3 transition-colors hover:text-ink"
                      >
                        {item.title}
                      </a>
                      {itemIndex < related.length - 1 && <span aria-hidden="true"> · </span>}
                    </span>
                  ))}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
