import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/config/site";
import type { FounderProfileContent } from "@/types";

/**
 * Founder profile at the top of /about/naveen-agnihotri: portrait in the blue gradient frame,
 * name, role, credentials, the full bio and a booking button.
 * Phones stack everything; desktop puts the portrait on the left and keeps it in view.
 *
 * The section is also marked up as a schema.org Person, with microdata rather than a
 * script tag, because the project rules do not allow inline scripts.
 */
export function FounderProfile({ content }: { content: FounderProfileContent }) {
  const { backLink, eyebrow, name, role, bio, photo, credentials, ctaLabel } = content;
  const fullName = `${name.lead} ${name.highlight}`;

  return (
    <section
      aria-labelledby="founder-title"
      itemScope
      itemType="https://schema.org/Person"
      className="bg-linear-to-b from-surface to-white pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <meta itemProp="name" content={fullName} />
      <link itemProp="image" href={new URL(photo.src, siteConfig.url).toString()} />
      <div hidden itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
        <meta itemProp="name" content={siteConfig.name} />
      </div>

      <div className="mx-auto max-w-240 px-5 sm:px-10 lg:max-w-360 lg:px-20">
        <Link
          href={backLink.href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-deep transition-colors hover:text-brand"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {backLink.label}
        </Link>

        <div className="mt-6 lg:mt-10 lg:grid lg:grid-cols-[26.25rem_minmax(0,1fr)] lg:items-start lg:gap-24">
          {/* Portrait. Stays in view on desktop while the bio scrolls. */}
          <div className="lg:sticky lg:top-28">
            <div className="rounded-3xl bg-linear-150 from-sky-soft via-sky to-sky-soft p-0.75 shadow-[0_2.5rem_4.375rem_-2.5rem_rgba(10,10,14,0.5)] lg:rounded-[1.875rem]">
              <div className="aspect-[4/4.4] overflow-hidden rounded-[1.3125rem] bg-line lg:aspect-[4/5] lg:rounded-[1.6875rem]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  preload
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 60rem, 100vw"
                  className="size-full object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 lg:mt-0">
            <Eyebrow dashes="start">{eyebrow}</Eyebrow>
            <h1
              id="founder-title"
              className="mt-4 font-display text-[2.25rem] leading-[1.1] font-semibold tracking-[-0.02em] text-ink sm:text-[3rem] lg:mt-5 lg:text-[3.5rem]"
            >
              {name.lead} <span className="text-brand">{name.highlight}</span>
            </h1>
            <p itemProp="jobTitle" className="mt-2.5 text-base font-medium text-body lg:text-lg">
              {role}
            </p>

            <ul className="mt-4.5 flex flex-wrap gap-2.5">
              {credentials.map((credential) => (
                <li
                  key={credential}
                  className="inline-flex h-9 items-center rounded-full px-4 font-mono text-xs font-medium tracking-[0.06em] text-sky-deep uppercase shadow-[inset_0_0_0_0.09375rem_var(--color-sky-soft)]"
                >
                  {credential}
                </li>
              ))}
            </ul>

            <div itemProp="description" className="mt-7 max-w-180 space-y-4 text-base leading-[1.7] text-body lg:text-[1.0625rem]">
              {bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8">
              <ButtonLink href={siteConfig.bookDemoHref} withArrow shape="pill" className="w-full sm:w-auto">
                {ctaLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
