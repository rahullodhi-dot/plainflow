import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PageHero } from "@/components/shared/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/config/site";
import type { FounderProfileContent, FounderStoryRow } from "@/types";

/**
 * Founder page content (/about/naveen-agnihotri): the name, role and introduction
 * beside the portrait, then "The full story" as labelled rows.
 *
 * The section is also marked up as a schema.org Person, with microdata rather than a
 * script tag, because the project rules do not allow inline scripts.
 */
export function FounderProfile({ content }: { content: FounderProfileContent }) {
  const { homeLink, eyebrow, name, role, intro, storyTitle, story, photo, credentials } = content;
  const fullName = `${name.lead} ${name.highlight}`;

  return (
    <article
      aria-labelledby="founder-title"
      itemScope
      itemType="https://schema.org/Person"
      className="bg-white text-left"
    >
      <meta itemProp="name" content={fullName} />
      <link itemProp="image" href={new URL(photo.src, siteConfig.url).toString()} />
      <div hidden itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
        <meta itemProp="name" content={siteConfig.name} />
      </div>

      <PageHero
        titleId="founder-title"
        breadcrumb={
          <Link
            href={homeLink.href}
            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-muted uppercase transition-colors hover:text-brand"
          >
            <ArrowLeft aria-hidden="true" className="size-3" />
            {homeLink.label}
          </Link>
        }
        eyebrow={eyebrow}
        title={
          <>
            {name.lead} <span className="text-brand">{name.highlight}</span>
          </>
        }
        aside={
          <div className="aspect-[4/4.4] overflow-hidden rounded-3xl bg-mist sm:mx-auto sm:max-w-105 lg:mr-0 lg:aspect-auto lg:h-108">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              preload
              sizes="(min-width: 640px) 33rem, 110vw"
              className="size-full object-cover object-[50%_25%]"
            />
          </div>
        }
      >
        <p itemProp="jobTitle" className="mt-3 text-lg font-medium text-body">
          {role}
        </p>
        <p itemProp="description" className="mt-4 text-base leading-[1.6] text-body">
          {intro}
        </p>
        <ul className="mt-5 flex flex-wrap gap-3">
          {credentials.map((credential) => (
            <li
              key={credential}
              className="inline-flex h-9 items-center rounded-full px-4 font-mono text-xs font-medium tracking-[0.06em] text-sky-deep uppercase shadow-[inset_0_0_0_0.09375rem_var(--color-sky-soft)]"
            >
              {credential}
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="mx-auto max-w-240 px-5 py-14 sm:px-10 sm:py-20 lg:max-w-360 lg:px-20 lg:py-24">
        <h2 className="heading-section text-ink">
          {storyTitle}
        </h2>
        <dl className="mt-6 border-b border-mist-line lg:mt-7">
          {story.map((row) => (
            <div
              key={row.label}
              className="grid gap-3 border-t border-mist-line py-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16 lg:py-8"
            >
              <dt>
                <Eyebrow dashes="start">{row.label}</Eyebrow>
              </dt>
              <dd className="max-w-205 text-base leading-[1.75] text-body">
                <StoryText row={row} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

/** A story paragraph with the company names picked out in bold. */
function StoryText({ row }: { row: FounderStoryRow }) {
  const companies = row.companies ?? [];
  if (companies.length === 0) return row.text;

  // The brackets keep the matched names in the split result
  const parts = row.text.split(new RegExp(`(${companies.join("|")})`));
  return parts.map((part, index) =>
    companies.includes(part) ? (
      <strong key={index} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
