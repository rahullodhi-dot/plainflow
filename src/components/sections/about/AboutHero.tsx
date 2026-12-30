import { PageHero, PageHeroText } from "@/components/shared/PageHero";
import type { AboutPageContent } from "@/types";

interface AboutHeroProps {
  hero: AboutPageContent["hero"];
}

/** Top of /about: heading and introduction, with three key figures beside them. */
export function AboutHero({ hero }: AboutHeroProps) {
  const { eyebrow, title, description, stats } = hero;

  return (
    <PageHero
      eyebrow={eyebrow}
      title={
        <>
          {title.lead} <span className="text-brand">{title.highlight}</span>
        </>
      }
      aside={
        <dl className="divide-y divide-mist-line rounded-3xl bg-mist px-7 py-2 lg:px-10">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-2 py-6 lg:py-8">
              <dt className="text-base text-body">{stat.label}</dt>
              <dd className="font-display text-4xl leading-none font-semibold tracking-[-0.02em] text-ink">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      }
    >
      <PageHeroText>{description}</PageHeroText>
    </PageHero>
  );
}
