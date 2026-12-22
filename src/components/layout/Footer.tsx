import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Logo } from "@/components/layout/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { footerContent } from "@/data/navigation";

/**
 * Global website footer.
 *
 * Used on the homepage and across all site routes in (site)/layout.tsx.
 * Matches Footer.dc.html on desktop (4 columns) and BlogR/CaseStudiesR on mobile & tablet
 * (brand + Services + Company grid, followed by square-rounded Book a demo button).
 *
 * All links and copy originate from src/data/navigation.ts (footerContent).
 */
export function Footer() {
  const { tagline, description, services, company, contact, copyright, compliance, social } =
    footerContent;

  return (
    <footer
      id="footer"
      className="relative border-t border-sky-soft bg-gradient-to-b from-[#F7F7F8] to-[#F1F1F3] pt-12 pb-8 lg:pt-[4.25rem] lg:pb-9"
    >
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        {/* Main navigation grid */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-[1.4fr_1fr_1fr] lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand info */}
          <div className="col-span-full sm:col-auto">
            <Logo className="w-[8.25rem] lg:w-[9.375rem]" />
            <p className="mt-4 lg:mt-[1.375rem] max-w-[18.75rem] font-sans text-base leading-normal font-semibold text-ink">
              {tagline}
            </p>
            <p className="mt-2 lg:mt-3 max-w-[18.75rem] lg:max-w-[20rem] font-sans text-sm leading-[1.6] text-muted">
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
                    className="flex size-10 items-center justify-center rounded-full bg-brand text-white transition-colors duration-300 hover:bg-brand-hover"
                  >
                    <SocialIcon icon={profile.icon} className="size-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div>
            <p className="mb-1.5 lg:mb-[1.125rem] font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              {services.title}
            </p>
            <ul>
              {services.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block py-[0.4375rem] lg:py-0 lg:mt-3 font-sans text-[0.9375rem] lg:text-base text-[#2E2E33] transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <p className="mb-1.5 lg:mb-[1.125rem] font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              {company.title}
            </p>
            <ul>
              {company.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block py-[0.4375rem] lg:py-0 lg:mt-3 font-sans text-[0.9375rem] lg:text-base text-[#2E2E33] transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch column (desktop only) */}
          <div className="hidden lg:block">
            <p className="mb-[1.125rem] font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              {contact.title}
            </p>
            <Link
              href={contact.ctaHref}
              className="inline-flex h-[2.875rem] items-center gap-2 rounded-full bg-brand px-6 font-sans text-[0.9375rem] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(179,18,30,0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
            >
              <span>{contact.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${contact.email}`}
              className="mt-4 block font-sans text-base text-[#2E2E33] transition-colors hover:text-brand"
            >
              {contact.email}
            </a>
          </div>
        </div>

        {/* Mobile/Tablet Book a demo button (below grid per BlogR/CaseStudiesR.dc.html) */}
        <Link
          href={contact.ctaHref}
          className="mt-7 inline-flex w-full sm:w-auto h-[3.25rem] items-center justify-center gap-2.5 rounded-[0.875rem] bg-brand px-6 font-sans text-base font-semibold text-white shadow-[0_14px_28px_-14px_rgba(179,18,30,0.75)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover lg:hidden"
        >
          <span>{contact.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={`mailto:${contact.email}`}
          className="mt-4 block font-sans text-[0.9375rem] text-[#2E2E33] transition-colors hover:text-brand lg:hidden"
        >
          {contact.email}
        </a>

        {/* Bottom bar with copyright and compliance */}
        <div className="mt-8 lg:mt-16 flex flex-wrap items-center justify-between gap-2 border-t border-sky-soft pt-5 lg:pt-6 text-[0.8125rem] lg:text-sm text-muted">
          <span>{copyright}</span>
          <span className="flex items-center gap-1.5">
            <span className="font-mono font-medium">{compliance.code}</span>
            <span>{compliance.text}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
