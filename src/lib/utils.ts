/**
 * Joins class names and skips empty values, so conditional classes stay readable:
 * cn("base", isOpen && "open")
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Link props that open other websites, such as the Calendly booking page, in a new tab.
 * Pages of this site get nothing, so they keep opening in the same tab.
 */
export function newTabProps(href: unknown) {
  return typeof href === "string" && /^https?:/.test(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}
