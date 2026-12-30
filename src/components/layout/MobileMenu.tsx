"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

import { Logo } from "./Logo";

interface MobileMenuProps {
  items: NavItem[];
}

const iconButtonClasses =
  "flex size-11 cursor-pointer items-center justify-center rounded-xl bg-surface text-ink transition-colors hover:bg-surface-strong";

// Thin blue divider used between menu rows, same as the header border
const dividerClasses = "border-b border-sky-soft/60";

/**
 * Burger button and full-screen menu for screens below the lg breakpoint.
 * This is the only interactive part of the header, so it is the only Client Component.
 */
export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  // While the menu is open: lock page scroll and let Escape close it
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(true)}
        className={iconButtonClasses}
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      {/*
        The panel is portalled to <body>. The header uses backdrop-filter, which would
        otherwise turn "fixed inset-0" into a box the size of the header.
        Rendering only after a click means document is always available here.
      */}
      {isOpen &&
        createPortal(
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex animate-menu-in flex-col bg-white"
        >
          {/* Top bar mirrors the header so the logo does not jump when the menu opens */}
          <div className={`${dividerClasses} px-5 sm:px-10`}>
            <div className="mx-auto flex h-16 max-w-240 items-center justify-between sm:h-18">
              <Logo className="w-33" onNavigate={close} />
              <button type="button" aria-label="Close menu" onClick={close} className={iconButtonClasses}>
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>

          <nav aria-label="Primary" className="flex-1 overflow-y-auto px-5 pt-2 sm:px-10">
            <div className="mx-auto max-w-240">
              {items.map((item) =>
                item.children ? (
                  <MobileGroup key={item.label} item={item} onNavigate={close} />
                ) : (
                  <MobileLink key={item.href} href={item.href} label={item.label} onNavigate={close} />
                ),
              )}
            </div>
          </nav>

          <div className="px-5 pt-4 pb-7 sm:px-10">
            <div className="mx-auto max-w-240">
              <ButtonLink href={siteConfig.bookDemoHref} withArrow className="w-full" onClick={close}>
                Book a demo
              </ButtonLink>
            </div>
          </div>
        </div>,
          document.body,
        )}
    </div>
  );
}

interface MobileLinkProps {
  href: string;
  label: string;
  onNavigate: () => void;
}

/** A large top-level row with a red arrow on the right. */
function MobileLink({ href, label, onNavigate }: MobileLinkProps) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`${dividerClasses} flex items-center justify-between py-4.5 text-xl font-semibold text-ink`}
    >
      {label}
      <ArrowRight aria-hidden="true" className="size-5 text-brand" />
    </Link>
  );
}

/**
 * A collapsible group, for example Resources. Collapsed by default; the row
 * toggles the child links open and the chevron flips to show the state.
 */
function MobileGroup({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const panelId = useId();

  return (
    <div className={dividerClasses}>
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="flex w-full cursor-pointer items-center justify-between py-4.5 text-left text-xl font-semibold text-ink"
      >
        {item.label}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-5 text-brand transition-transform duration-500 ease-out-expo",
            isExpanded && "rotate-180",
          )}
        />
      </button>

      {/*
        Animating grid rows from 0fr to 1fr gives a smooth height transition without
        measuring the content. inert keeps hidden links out of the Tab order.
      */}
      <div
        id={panelId}
        inert={!isExpanded}
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-out-expo",
          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        {/* Padding sits on the inner list, so the collapsed panel is truly zero height */}
        <div className="overflow-hidden">
          <ul className="pb-2.5 pl-4">
            {item.children?.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={onNavigate}
                  className="block py-2.5 text-[1.0625rem] font-medium text-body transition-colors hover:text-brand"
                >
                  {child.mobileLabel ?? child.label}
                </Link>
              </li>
            ))}
            {item.allLink && (
              <li>
                <Link
                  href={item.allLink.href}
                  onClick={onNavigate}
                  className="inline-flex items-center gap-2 py-2.5 text-[1.0625rem] font-semibold text-brand"
                >
                  {item.allLink.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
