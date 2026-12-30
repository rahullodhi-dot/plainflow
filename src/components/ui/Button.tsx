import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

import { cn, newTabProps } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md";
type ButtonShape = "rounded" | "pill";

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** "pill" gives fully round ends, used on dark sections. */
  shape?: ButtonShape;
  /** Shows a trailing arrow that nudges right on hover. */
  withArrow?: boolean;
}

/*
  Base styles. On hover a second colour slides in from the left. That layer is the
  ::before pseudo element, kept behind the label with -z-10 inside an isolated stack.
*/
const baseClasses =
  "group relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden font-sans font-semibold " +
  "transition-[transform,box-shadow] duration-600 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 " +
  "before:absolute before:inset-0 before:-z-10 before:-translate-x-[102%] before:transition-transform before:duration-700 before:ease-out-expo hover:before:translate-x-0";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[0_0.375rem_1.125rem_rgba(139,0,13,0.22)] hover:shadow-[0_0.75rem_1.625rem_rgba(139,0,13,0.28)] before:bg-brand-hover",
  secondary:
    "bg-transparent text-ink shadow-[inset_0_0_0_0.09375rem_var(--color-line-strong)] hover:shadow-[inset_0_0_0_0.09375rem_var(--color-ink)] before:bg-surface-strong",
};

// Minimum heights rather than fixed ones, so a long label that wraps on a narrow phone
// grows the button instead of spilling out of it
const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-5 py-2 text-sm leading-tight",
  md: "min-h-13 px-6.5 py-2.5 text-base leading-tight",
};

const shapeClasses: Record<ButtonShape, string> = {
  rounded: "rounded-xl",
  pill: "rounded-full",
};

/**
 * Link styled as a button. Most calls to action on a marketing site navigate
 * somewhere, so this renders a Next.js Link rather than a <button>.
 * Links to other websites (Book a demo goes to Calendly) open in a new tab by themselves.
 */
export function ButtonLink({
  variant = "primary",
  size = "md",
  shape = "rounded",
  withArrow = false,
  className,
  children,
  ...linkProps
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], shapeClasses[shape], className)}
      {...newTabProps(linkProps.href)}
      {...linkProps}
    >
      <span className="text-center">{children}</span>
      {withArrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 flex-none transition-transform duration-600 ease-out-expo group-hover:translate-x-1.25"
        />
      )}
    </Link>
  );
}
