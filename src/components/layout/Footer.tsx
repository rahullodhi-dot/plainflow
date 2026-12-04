import Link from "next/link";

import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { footerContent } from "@/data/navigation";

/**
 * Global website footer.
 *
 * Used on the homepage and across all site routes in (site)/layout.tsx.
 * Features 4 columns: Brand, Services, Company, and Get in touch CTA,
 * followed by a legal compliance bar.
 *
 * All links and copy originate from src/data/navigation.ts (footerContent).
 */
export function Footer() {
  const { tagline, description, services, company, contact, copyright, compliance, social } =
    footerContent;

  return (
    <footer
      id="footer"
      className="relative border-t border-[#A9CBEA] bg-gradient-to-b from-[#F7F7F8] to-[#F1F1F3] pt-14 pb-10 sm:pt-16 sm:pb-12 lg:pt-[4.25rem] lg:pb-9"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        {/* Main 4-column navigation grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_0.8fr_1fr] lg:gap-10">
          {/* Brand info */}
          <div>
            <Logo className="w-[8.25rem]" />
            <p className="mt-5.5 max-w-75 font-sans text-base leading-normal font-semibold text-ink">
              {tagline}
            </p>
            <p className="mt-3 max-w-80 font-sans text-sm leading-relaxed text-muted">
              {description}
            </p>

            {/* Social profiles, opening in a new tab */}
            <ul className="mt-5 flex items-center gap-2.5">
              {social.map((profile) => (
                <li key={profile.href}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={profile.label}
                    title={profile.label}
                    className="flex size-10 items-center justify-center rounded-full bg-white text-ink shadow-[inset_0_0_0_0.0625rem_var(--color-line-strong)] transition-colors duration-300 hover:bg-brand hover:text-white hover:shadow-none"
                  >
                    <SocialIcon icon={profile.icon} className="size-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              {services.title}
            </p>
            <ul className="mt-3 space-y-3">
              {services.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-[0.9375rem] text-[#2E2E33] transition-colors hover:text-brand sm:text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              {company.title}
            </p>
            <ul className="mt-3 space-y-3">
              {company.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-[0.9375rem] text-[#2E2E33] transition-colors hover:text-brand sm:text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch column */}
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              {contact.title}
            </p>
            <div className="mt-4.5">
              <ButtonLink
                href={contact.ctaHref}
                variant="primary"
                shape="pill"
                size="sm"
                withArrow
                className="h-11.5 px-6 text-[0.9375rem] shadow-[0_0.875rem_1.75rem_-0.75rem_rgba(179,18,30,0.7)]"
              >
                {contact.ctaLabel}
              </ButtonLink>
            </div>
            <a
              href={`mailto:${contact.email}`}
              className="mt-4 block font-sans text-[0.9375rem] text-[#2E2E33] transition-colors hover:text-brand"
            >
              {contact.email}
            </a>
          </div>
        </div>

        {/* Bottom bar with copyright and compliance */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#A9CBEA] pt-6 text-sm text-muted sm:flex-row lg:mt-16">
          <span>{copyright}</span>
          <span className="flex items-center gap-1.5">
            <span className="font-mono font-medium text-ink">{compliance.code}</span>
            <span>{compliance.text}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
