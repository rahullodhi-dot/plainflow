import type { DashboardMetric } from "@/types";

/**
 * Formats a dashboard metric, for example { value: 24.8, prefix: "$", suffix: "M" } as "$24.8M".
 * `fraction` scales the value from 0 to 1, which is how count-up animations show a partial number.
 */
export function formatMetric(metric: DashboardMetric, fraction = 1): string {
  const amount = (metric.value * fraction).toFixed(metric.decimals);
  return `${metric.prefix ?? ""}${amount}${metric.suffix ?? ""}`;
}

/**
 * Replaces {placeholders} in a content string.
 * fillTemplate("Reconciling {done} of {total}", { done: 2, total: 4 }) returns "Reconciling 2 of 4".
 */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/**
 * Keeps a hyphenated word such as "multi-entity" on one line. An invisible "word joiner"
 * after each hyphen stops the browser from breaking the line there.
 */
export function keepTogether(word: string): string {
  return word.replaceAll("-", "-\u2060");
}
