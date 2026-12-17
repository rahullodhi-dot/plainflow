import Link from "next/link";
import { ChevronDown } from "lucide-react";

import type { NavItem } from "@/types";

interface NavigationProps {
  items: NavItem[];
}

const linkClasses =
  "relative py-2 text-[0.9375rem] font-medium text-ink-soft transition-colors duration-300 hover:text-brand";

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
    <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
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

/** A top-level item with a hover and focus dropdown panel. */
function NavDropdown({ item }: { item: NavItem }) {
  return (
    <div className="group relative flex items-center">
      <Link href={item.href} aria-haspopup="true" className={`${linkClasses} inline-flex items-center gap-1.5`}>
        {item.label}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2.4}
          className="size-3 transition-transform duration-500 ease-out-expo group-hover:rotate-180 group-has-focus-visible:rotate-180"
        />
      </Link>

      {/*
        The panel sits 6px below the trigger. The ::before strip fills that gap,
        so moving the pointer from the trigger into the panel does not close it.
      */}
      <div
        className={
          "invisible absolute top-full -left-4.5 mt-1.5 min-w-47.5 translate-y-2 rounded-[0.875rem] border border-line bg-white p-2 opacity-0 " +
          "shadow-[0_1.125rem_2.5rem_rgba(11,18,36,0.10)] transition-[opacity,transform,visibility] duration-500 ease-out-expo " +
          "before:absolute before:inset-x-0 before:-top-3 before:h-3 " +
          "group-has-focus-visible:visible group-has-focus-visible:translate-y-0 group-has-focus-visible:opacity-100 " +
          "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
        }
      >
        {item.children?.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            className="block whitespace-nowrap rounded-[0.5625rem] px-3 py-2.5 text-[0.9375rem] font-medium text-ink-soft transition-colors duration-400 ease-out-expo hover:bg-surface hover:text-brand focus-visible:bg-surface focus-visible:text-brand"
          >
            {child.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
