import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CircleQuestionMark, SquarePlay, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { NavIconKey, NavItem, NavLink } from "@/types";

import { ConsolidationFlow } from "./ConsolidationFlow";
import { GuideOutline } from "./GuideOutline";
import { NavDropdownGroup } from "./NavDropdownGroup";

interface NavigationProps {
  items: NavItem[];
}

// Icons for the Resources columns, by the key used in the data file
const columnIcons: Record<NavIconKey, LucideIcon> = {
  guides: BookOpen,
  talks: SquarePlay,
  questions: CircleQuestionMark,
};

const linkClasses =
  "relative py-2 text-base font-medium text-ink-soft transition-colors duration-300 hover:text-brand";

/*
  Shared show and hide behaviour for every dropdown panel. The panel opens on hover and
  on keyboard focus inside the group. The ::before strip fills the 12px gap above the
  panel, so moving the pointer from the trigger into the panel does not close it.
  After a click NavDropdownGroup sets data-closed, which wins over hover and focus.
*/
const panelClasses =
  "invisible absolute top-full z-50 mt-3 translate-y-2 border border-line bg-white opacity-0 " +
  "shadow-[0_1.5rem_3rem_rgba(30,16,18,0.10)] transition-[opacity,transform,visibility] duration-500 ease-out-expo " +
  "before:absolute before:inset-x-0 before:-top-3 before:h-3 " +
  "group-has-focus-visible:visible group-has-focus-visible:translate-y-0 group-has-focus-visible:opacity-100 " +
  "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 " +
  "group-data-closed:invisible! group-data-closed:opacity-0! group-data-closed:duration-200";

const itemHoverClasses =
  "transition-colors duration-400 ease-out-expo hover:bg-brand/5 focus-visible:bg-brand/5";

/**
 * Desktop navigation. Hidden below the lg breakpoint, where the mobile menu takes over.
 *
 * Dropdowns open with pure CSS (group-hover and group-has-focus-visible), so this stays a
 * Server Component. Keyboard users can Tab into a dropdown because keyboard focus inside the
 * group keeps it open. Only closing after a click needs JavaScript, see NavDropdownGroup.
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
 * The panel is positioned against the header row (not this item), so it can
 * span the whole header width. The header row is the nearest positioned parent.
 */
function NavDropdown({ item }: { item: NavItem }) {
  return (
    <NavDropdownGroup name={item.label}>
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

      <FeaturedPanel item={item} />
    </NavDropdownGroup>
  );
}

/**
 * Wide panel used by every dropdown: the first link as a large red featured card, and the
 * others beside it as a grid of links or, for Resources, as three columns.
 * It reaches past the page margin so the card text lines up with the logo.
 */
function FeaturedPanel({ item }: { item: NavItem }) {
  const [featured, ...others] = item.children ?? [];
  if (!featured) return null;

  const hasColumns = others.some((link) => link.column);

  return (
    <div className={cn(panelClasses, "inset-x-10 overflow-hidden rounded-2xl")}>
      <div
        className={cn(
          "grid",
          hasColumns ? "grid-cols-[20rem_minmax(0,1fr)]" : "grid-cols-[24rem_minmax(0,1fr)]",
        )}
      >
        <FeaturedCard link={featured} labels={item.menuLabels} isNarrow={hasColumns} />
        {hasColumns ? <LinkColumns links={others} /> : <LinkGrid item={item} links={others} />}
      </div>
    </div>
  );
}

interface FeaturedCardProps {
  link: NavLink;
  labels: NavItem["menuLabels"];
  /** Smaller title for the narrower card next to three columns. */
  isNarrow: boolean;
}

/** Large red card on the left of a panel, with a photo or a line drawing. */
function FeaturedCard({ link, labels, isNarrow }: FeaturedCardProps) {
  return (
    <Link
      href={link.href}
      className="group/featured relative flex flex-col justify-between gap-4 overflow-hidden bg-[#7A000B] px-10 py-6 text-white transition-colors duration-400 hover:bg-brand"
    >
      {link.image && (
        <>
          <Image
            src={link.image}
            alt=""
            fill
            sizes="24rem"
            className="object-cover object-[60%_30%] transition-transform duration-1200 ease-out-expo group-hover/featured:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(90,0,8,0.62)_0%,rgba(139,0,13,0.30)_32%,rgba(125,0,12,0.88)_66%,#7A000B_100%)]"
          />
        </>
      )}
      <span className="relative z-10 font-mono text-xs font-medium tracking-[0.12em] uppercase text-white/85">
        {labels?.featured}
      </span>
      {link.illustration === "consolidation" && <ConsolidationFlow className="w-52" />}
      {link.illustration === "guide" && <GuideOutline className="w-14" />}
      <span className="relative z-10 flex flex-col">
        {link.category && <span className="mb-1.5 text-sm font-medium">{link.category}</span>}
        <span
          className={cn(
            "font-display leading-[1.2] font-semibold",
            isNarrow ? "text-xl" : "text-2xl",
          )}
        >
          {link.label}
        </span>
        {link.description && (
          <span className="mt-2 max-w-70 text-note leading-normal">{link.description}</span>
        )}
        <span className="mt-3 inline-flex items-center gap-2.5 text-note font-semibold">
          {labels?.featuredCta}
          <ArrowRight
            aria-hidden="true"
            className="size-4.5 transition-transform duration-500 ease-out-expo group-hover/featured:translate-x-1"
          />
        </span>
      </span>
    </Link>
  );
}

/** Red link with an arrow to a whole page, e.g. "View all articles". */
function AllLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group/all inline-flex min-h-8 items-center gap-2.5 text-note font-semibold text-brand"
    >
      {label}
      <ArrowRight
        aria-hidden="true"
        className="size-4.5 transition-transform duration-500 ease-out-expo group-hover/all:translate-x-1"
      />
    </Link>
  );
}

/** Two column grid of links with a "View all" link underneath. Used by Case studies and Blog. */
function LinkGrid({ item, links }: { item: NavItem; links: NavLink[] }) {
  return (
    <div className="flex flex-col gap-2 px-7 pt-6 pb-4">
      <p className="px-4 font-mono text-xs font-medium tracking-[0.12em] uppercase text-muted">
        {item.menuLabels?.list}
      </p>

      <div className="grid grid-cols-2 gap-x-3 gap-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn("group/item flex flex-col gap-1 rounded-[0.625rem] px-4 py-2.5", itemHoverClasses)}
          >
            {link.category && <span className="text-label font-medium text-brand">{link.category}</span>}
            <span className="font-display text-lg leading-[1.3] font-medium text-ink transition-colors group-hover/item:text-brand">
              {link.label}
            </span>
            {link.description && <span className="text-sm leading-normal text-muted">{link.description}</span>}
          </Link>
        ))}
      </div>

      {item.allLink && (
        <div className="mt-auto border-t border-line px-4 pt-3">
          <AllLink {...item.allLink} />
        </div>
      )}
    </div>
  );
}

/** Columns with an icon, a title, a few direct links and an "All ..." link. Used by Resources. */
function LinkColumns({ links }: { links: NavLink[] }) {
  return (
    <div className="grid grid-cols-3 divide-x divide-line px-3 pt-5 pb-4">
      {links.map(({ label, href, description, column }) => {
        if (!column) return null;
        const Icon = columnIcons[column.icon];

        return (
          <div key={href} className="flex flex-col gap-2 px-5">
            <Link href={href} className="group/title flex min-h-14 items-center gap-3">
              <span className="flex size-10 flex-none items-center justify-center rounded-[0.625rem] bg-brand/10 text-brand">
                <Icon aria-hidden="true" strokeWidth={1.8} className="size-5" />
              </span>
              <span className="flex flex-col">
                <span className="font-display text-lg font-semibold text-ink transition-colors group-hover/title:text-brand">
                  {label}
                </span>
                <span className="text-label leading-[1.45] text-muted">{description}</span>
              </span>
            </Link>

            <div className="flex flex-1 flex-col border-t border-line pt-1.5">
              {column.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn("group/item flex flex-col gap-0.5 rounded-[0.625rem] px-2 py-1.5", itemHoverClasses)}
                >
                  {link.category && <span className="text-label text-brand">{link.category}</span>}
                  <span className="text-note leading-[1.45] font-medium text-ink transition-colors group-hover/item:text-brand">
                    {link.label}
                  </span>
                  {link.note && <span className="text-label text-muted">{link.note}</span>}
                </Link>
              ))}
            </div>

            <div className="px-2">
              <AllLink href={href} label={column.allLabel} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
