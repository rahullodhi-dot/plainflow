import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";

import { CookieSettingsButton } from "@/components/layout/CookieSettingsButton";
import { Logo } from "@/components/layout/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { footerContent } from "@/data/navigation";
import { newTabProps } from "@/lib/utils";
import type { FooterColumn } from "@/types";

const columnTitleClasses =
  "mb-1.5 font-display text-lg font-semibold text-ink lg:mb-4";

/** Round white tile that holds a small red icon in the "Get in touch" column. */
function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-9 flex-none items-center justify-center rounded-full border border-sky-soft bg-white text-brand">
      {children}
    </span>
  );
}

/** A titled column of footer links. `children` is an extra list item under them. */
function LinkColumn({ column, children }: { column: FooterColumn; children?: ReactNode }) {
  return (
    <div>
      <p className={columnTitleClasses}>{column.title}</p>
      <ul>
        {column.links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="block py-1.75 text-base text-body transition-colors hover:text-brand lg:mt-3 lg:py-0"
            >
              {link.label}
            </Link>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
}

/** Row of links that open an AI assistant with a question about Plainflow typed in. */
function AskAiRow({ askAi }: { askAi: FooterColumn }) {
  return (
    <div className="mt-9 flex flex-col gap-3.5 border-t border-sky-soft pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 lg:mt-12">
      <p className="font-display text-lg font-semibold text-ink">{askAi.title}</p>
      <ul className="flex flex-wrap gap-2.5">
        {askAi.links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...newTabProps(link.href)}
              aria-label={`${askAi.title} with ${link.label} (opens in a new tab)`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-sky-soft bg-white px-4.5 text-note font-medium text-body transition-colors hover:border-brand hover:text-brand"
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" className="size-4 text-brand" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Global website footer, used on the homepage and by the (site) layout.
 * Four columns on desktop: brand, services, company and contact details. Below them the
 * "Ask AI" links and the copyright line.
 */
export function Footer() {
  const { tagline, description, services, company, askAi, contact, copyright, compliance, social } = footerContent;

  return (
    <footer id="footer" className="relative border-t border-mist-line bg-mist pt-12 pb-8 text-left max-sm:in-[body:has(#cookie-notice)]:pb-44 lg:pt-17 lg:pb-9">
      <div className="mx-auto max-w-[60rem] px-5 sm:px-10 lg:max-w-[90rem] lg:px-20">
        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-[21.25rem_18.75rem_max-content_max-content] lg:justify-between lg:gap-10">
          <div>
            <Logo className="w-33 lg:w-37.5" />
            <p className="mt-4 max-w-75 text-base leading-normal font-semibold text-ink lg:mt-5.5">{tagline}</p>
            <p className="mt-3 max-w-80 text-base leading-[1.6] text-body">{description}</p>
          </div>

          <LinkColumn column={services} />
          <LinkColumn column={company}>
            <li>
              <CookieSettingsButton />
            </li>
          </LinkColumn>

          <div>
            <p className={columnTitleClasses}>{contact.title}</p>
            <div className="mt-3 flex flex-col gap-3.5 lg:mt-0">
              <a
                href={`mailto:${contact.email}`}
                title={contact.email}
                className="flex items-center gap-3 text-base text-body transition-colors hover:text-brand"
              >
                <IconTile>
                  <Mail aria-hidden="true" className="size-4" />
                </IconTile>
                {contact.emailLabel}
              </a>

              <address className="flex items-center gap-3 text-base leading-normal text-body not-italic">
                <IconTile>
                  <MapPin aria-hidden="true" className="size-4" />
                </IconTile>
                <span>
                  {contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </address>

              {/* Social profiles as icons only, opening in a new tab. The name is read out by screen readers. */}
              <ul className="flex flex-wrap gap-3">
                {social.map((profile) => (
                  <li key={profile.href}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Plainflow on ${profile.label} (opens in a new tab)`}
                      className="block rounded-full transition-opacity hover:opacity-70"
                    >
                      <IconTile>
                        <SocialIcon icon={profile.icon} className="size-4" />
                      </IconTile>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <AskAiRow askAi={askAi} />

        {/* Compliance first, on the left: the cookie notice sits in the right corner on tablet and desktop and would cover it */}
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-sky-soft pt-5 text-sm text-muted lg:pt-6">
          <span>
            <span className="font-mono font-medium">{compliance.code}</span> {compliance.text}
          </span>
          <span>{copyright}</span>
        </div>
      </div>
    </footer>
  );
}
