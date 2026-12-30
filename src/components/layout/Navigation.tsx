import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { NavItem, NavLink } from "@/types";

import { ConsolidationFlow } from "./ConsolidationFlow";
import { navIcons } from "./navIcons";

interface NavigationProps {
  items: NavItem[];
}

const linkClasses =
  "relative py-2 text-base font-medium text-ink-soft transition-colors duration-300 hover:text-brand";

/*
  Shared show and hide behaviour for every dropdown panel. The panel opens on hover and
  on keyboard focus inside the group. The ::before strip fills the 12px gap above the
  panel, so moving the pointer from the trigger into the panel does not close it.
*/
const panelClasses =
  "invisible absolute top-full z-50 mt-3 translate-y-2 border border-line bg-white opacity-0 " +
  "shadow-[0_1.5rem_3rem_rgba(30,16,18,0.10)] transition-[opacity,transform,visibility] duration-500 ease-out-expo " +
  "before:absolute before:inset-x-0 before:-top-3 before:h-3 " +
  "group-has-focus-visible:visible group-has-focus-visible:translate-y-0 group-has-focus-visible:opacity-100 " +
  "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100";

const itemHoverClasses =
  "transition-colors duration-400 ease-out-expo hover:bg-brand/5 focus-visible:bg-brand/5";

/**
 * Desktop navigation. Hidden below the lg breakpoint, where the mobile menu takes over.
 *
 * Dropdowns open with pure CSS (group-hover and group-has-focus-visible), so this stays a
 * Server Component and ships no JavaScript. Keyboard users can Tab into a dropdown
 * because keyboard focus inside the group keeps it open. Focus left behind by a mouse click
 * does not count, so the dropdown closes as soon as the pointer leaves.
 */
export function Navigation({ items }: NavigationProps) {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-9 self-stretch lg:flex">
      {items.map((item) =>
        item.children ? (
          <NavDropdown key={item.label} item={item} />
        ) : (
          <Link key={item.href} href={item.href} className={linkClasses}>
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}

/**
 * A top-level item with a dropdown. The group fills the full header height, so the pointer
 * stays inside it on the way down to the panel.
 * The "featured" panel is positioned against the header row (not this item), so it can
 * span the whole header width. The header row is the nearest positioned parent.
 */
function NavDropdown({ item }: { item: NavItem }) {
  const isFeatured = item.menuStyle === "featured";

  return (
    <div className={cn("group flex items-center self-stretch", !isFeatured && "relative")}>
      <Link
        href={item.href}
        aria-haspopup="true"
        className={cn(
          linkClasses,
          "inline-flex items-center gap-1.5 group-hover:text-brand group-has-focus-visible:text-brand",
        )}
      >
        {item.label}
        <svg
          aria-hidden="true"
          viewBox="0 0 8 6"
          className="ml-0.5 h-1.25 w-1.75 fill-current transition-transform duration-500 ease-out-expo group-hover:rotate-180 group-has-focus-visible:rotate-180"
        >
          <path d="M0 0.5h8L4 5.5z" />
        </svg>
      </Link>

      {isFeatured ? <FeaturedPanel item={item} /> : <ListPanel item={item} />}
    </div>
  );
}

/** Small panel under the trigger, one row per link. Used by Resources. */
function ListPanel({ item }: { item: NavItem }) {
  return (
    <div className={cn(panelClasses, "-left-40 flex w-105 flex-col gap-1 rounded-2xl p-3")}>
      {item.children?.map((link) => <IconLink key={link.href} link={link} />)}
    </div>
  );
}

/** A Resources row: red icon tile, title and one line of description. */
function IconLink({ link }: { link: NavLink }) {
  const Icon = link.icon ? navIcons[link.icon] : null;

  return (
    <Link href={link.href} className={cn("group/item flex gap-4 rounded-[0.625rem] p-4", itemHoverClasses)}>
      {Icon && (
        <span className="flex size-11 flex-none items-center justify-center rounded-[0.625rem] bg-brand/10 text-brand">
          <Icon aria-hidden="true" strokeWidth={1.7} className="size-5.5" />
        </span>
      )}
      <span className="flex flex-col gap-1">
        <span className="font-display text-lg font-semibold text-ink transition-colors group-hover/item:text-brand">
          {link.label}
        </span>
        {link.description && <span className="text-sm leading-normal text-muted">{link.description}</span>}
      </span>
    </Link>
  );
}

/**
 * Wide panel for Case studies and Blog: the first link as a large red featured card with
 * a photo or a line drawing, the others in a two column grid, and a "View all" link
 * underneath. It reaches past the page margin so the card text lines up with the logo.
 */
function FeaturedPanel({ item }: { item: NavItem }) {
  const [featured, ...others] = item.children ?? [];
  if (!featured) return null;

  return (
    <div className={cn(panelClasses, "inset-x-10 overflow-hidden rounded-2xl")}>
      <div className="grid grid-cols-[27.5rem_minmax(0,1fr)]">
        <Link
          href={featured.href}
          className="group/featured relative flex flex-col justify-between gap-7 overflow-hidden bg-[#7A000B] p-10 text-white transition-colors duration-400 hover:bg-brand"
        >
          {featured.image && (
            <>
              <Image
                src={featured.image}
                alt=""
                fill
                sizes="27.5rem"
                className="object-cover object-[60%_30%] transition-transform duration-1200 ease-out-expo group-hover/featured:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(90,0,8,0.62)_0%,rgba(139,0,13,0.30)_32%,rgba(125,0,12,0.88)_66%,#7A000B_100%)]"
              />
            </>
          )}
          <span className="relative z-10 font-mono text-xs font-medium tracking-[0.12em] uppercase text-white/85">
            {item.menuLabels?.featured}
          </span>
          {featured.illustration === "consolidation" && <ConsolidationFlow className="w-full" />}
          <span className="relative z-10 flex flex-col">
            {featured.category && <span className="mb-3 text-sm font-medium">{featured.category}</span>}
            <span className="font-display text-[2.125rem] leading-[1.2] font-semibold">{featured.label}</span>
            {featured.description && (
              <span className="mt-4 max-w-70 text-[0.9375rem] leading-normal">{featured.description}</span>
            )}
            <span className="mt-5 inline-flex items-center gap-2.5 text-[0.9375rem] font-semibold">
              {item.menuLabels?.featuredCta}
              <ArrowRight
                aria-hidden="true"
                className="size-4.5 transition-transform duration-500 ease-out-expo group-hover/featured:translate-x-1"
              />
            </span>
          </span>
        </Link>

        <div className="flex flex-col gap-4 p-10 pb-7">
          <p className="px-4 font-mono text-xs font-medium tracking-[0.12em] uppercase text-muted">
            {item.menuLabels?.list}
          </p>

          <div className="grid grid-cols-2 gap-3">
            {others.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn("group/item flex flex-col gap-2 rounded-[0.625rem] px-4 py-5", itemHoverClasses)}
              >
                {link.category && <span className="text-[0.8125rem] font-medium text-brand">{link.category}</span>}
                <span className="font-display text-xl leading-[1.35] font-medium text-ink transition-colors group-hover/item:text-brand">
                  {link.label}
                </span>
                {link.description && <span className="text-sm leading-normal text-muted">{link.description}</span>}
              </Link>
            ))}
          </div>

          {item.allLink && (
            <div className="mt-auto border-t border-line px-4 pt-5">
              <Link
                href={item.allLink.href}
                className="group/all inline-flex min-h-8 items-center gap-2.5 text-[0.9375rem] font-semibold text-brand"
              >
                {item.allLink.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4.5 transition-transform duration-500 ease-out-expo group-hover/all:translate-x-1"
                />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
