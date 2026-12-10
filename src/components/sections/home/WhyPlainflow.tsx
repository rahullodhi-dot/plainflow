import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { whyPlainflowContent } from "@/data/home";
import type { WhyPlainflowCard } from "@/types";

/**
 * "Why Plainflow" section on the homepage (Why.dc.html on desktop, HomeR.dc.html on mobile).
 * Heading and intro, four numbered reason cards, then a dark band for advisory firms.
 */
export function WhyPlainflow() {
  const { eyebrow, title, description, cards, partner } = whyPlainflowContent;

  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative bg-white py-14 sm:py-20 lg:pt-16 lg:pb-24"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />

      <div className="mx-auto max-w-240 px-5 sm:px-10 lg:max-w-360 lg:px-20">
        {/* Heading on the left, intro on the right from desktop up */}
        <Reveal>
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
            <div>
              <Eyebrow dashes="start">{eyebrow}</Eyebrow>
              <h2
                id="why-title"
                className={
                  "mt-3.5 max-w-180 font-display text-[1.75rem] leading-[1.28] font-semibold tracking-[-0.01em] text-balance text-ink " +
                  "sm:text-[2.5rem] lg:mt-5 lg:text-[2.875rem] lg:leading-[1.15] lg:tracking-[-0.015em]"
                }
              >
                {title.lead} <span className="text-brand">{title.highlight}</span>
                {title.end}
              </h2>
            </div>
            <p className="mt-3.5 max-w-140 text-base leading-[1.6] text-body sm:text-[1.0625rem] lg:mt-0 lg:max-w-115 lg:leading-[1.65]">
              {description}
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-3.5 lg:mt-9 lg:grid-cols-12 lg:gap-5">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {cards.map((card, index) => (
              <Reveal key={card.title} delay={80 * index} className="h-full">
                <WhyCard card={card} number={index + 1} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={240} className="h-full lg:col-span-5">
            <div className="relative aspect-[4/3] h-full overflow-hidden rounded-[1.25rem] bg-ink lg:aspect-auto lg:min-h-full">
              <Image
                src="/images/man-data-M-cropped.jpg"
                alt="Finance executive standing inside glowing data architecture walls"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <PartnerBand {...partner} />
        </Reveal>
      </div>
    </section>
  );
}

interface WhyCardProps {
  card: WhyPlainflowCard;
  number: number;
}

/** One numbered reason card. Lifts slightly on hover on desktop. */
function WhyCard({ card, number }: WhyCardProps) {
  return (
    <article
      className={
        "h-full rounded-[1.125rem] bg-white p-5.5 shadow-[inset_0_0_0_0.09375rem_var(--color-sky-soft)] " +
        "lg:rounded-[1.25rem] lg:px-7 lg:py-6.5 lg:transition-[transform,box-shadow] lg:duration-600 lg:ease-out-expo " +
        "lg:hover:-translate-y-1 lg:hover:shadow-[inset_0_0_0_0.09375rem_var(--color-sky),0_1.5rem_2.5rem_-1.625rem_rgba(43,108,163,0.45)]"
      }
    >
      <span className="font-mono text-xs font-medium text-sky-deep lg:text-[0.8125rem]">
        {String(number).padStart(2, "0")}
      </span>
      <span aria-hidden="true" className="mt-2.5 mb-3.5 block h-0.5 w-6.5 bg-brand lg:mt-3.5 lg:mb-4 lg:w-7" />
      <h3 className="font-display text-[1.1875rem] leading-[1.25] font-semibold text-ink lg:text-xl">
        {card.title}
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-[1.6] text-body lg:mt-2.5">{card.description}</p>
    </article>
  );
}

interface PartnerBandProps {
  title: string;
  description: string;
  ctaLabel: string;
}

/** Dark band for advisory firms with a partnership call to action. */
function PartnerBand({ title, description, ctaLabel }: PartnerBandProps) {
  return (
    <div
      className={
        "mt-4 rounded-[1.125rem] bg-ink p-5.5 text-white " +
        "lg:mt-5.5 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:rounded-[1.375rem] lg:px-9 lg:py-6"
      }
    >
      <div>
        <h3 className="font-display text-[1.3125rem] leading-[1.25] font-semibold lg:text-2xl lg:leading-[1.2]">
          {title}
        </h3>
        <p className="mt-2.5 mb-4 max-w-200 text-[0.9375rem] leading-[1.6] text-white/75 lg:mt-2 lg:mb-0">
          {description}
        </p>
      </div>
      <ButtonLink href={siteConfig.bookDemoHref} withArrow shape="pill" className="flex-none">
        {ctaLabel}
      </ButtonLink>
    </div>
  );
}
