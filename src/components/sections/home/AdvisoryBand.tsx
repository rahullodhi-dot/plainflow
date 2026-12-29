import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { advisoryBandContent } from "@/data/home";

/**
 * Dark band for advisory firms on the homepage, just above the closing call to action.
 * It used to sit inside "Why Plainflow", where it broke the flow of the page.
 */
export function AdvisoryBand() {
  const { eyebrow, title, description, ctaLabel } = advisoryBandContent;

  return (
    <section aria-labelledby="advisory-title" className="bg-white pb-14 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-240 px-5 sm:px-10 lg:max-w-360 lg:px-20">
        <Reveal>
          <div className="rounded-[1.125rem] bg-ink p-5.5 text-white lg:flex lg:items-center lg:justify-between lg:gap-10 lg:rounded-[1.375rem] lg:px-9 lg:py-7">
            <div>
              <Eyebrow dashes="start" className="text-sky-soft">
                {eyebrow}
              </Eyebrow>
              <h2
                id="advisory-title"
                className="mt-3 font-display text-[1.3125rem] leading-[1.25] font-semibold lg:text-2xl lg:leading-[1.2]"
              >
                {title}
              </h2>
              <p className="mt-2.5 mb-4 max-w-200 text-[0.9375rem] leading-[1.6] text-white/75 lg:mt-2 lg:mb-0">
                {description}
              </p>
            </div>
            <ButtonLink href={siteConfig.bookDemoHref} withArrow shape="pill" className="flex-none">
              {ctaLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
