/**
 * Joins class names and skips empty values, so conditional classes stay readable:
 * cn("base", isOpen && "open")
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
