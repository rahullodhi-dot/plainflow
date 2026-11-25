import type { HeroDashboardContent, HeroFlowItem, HeroProofContent } from "@/types";

/**
 * Homepage copy, kept apart from the components so it can later come from a CMS
 * without touching any markup.
 */
export const heroContent = {
  eyebrow: {
    // Desktop shows the longer label; "and reporting" is dropped on small screens
    start: "Financial consolidation",
    desktopOnly: "and reporting",
    end: "for multi-entity enterprises",
  },
  title: {
    lead: "Complexity",
    highlight: "untangled.",
  },
  description:
    "Plainflow brings your ERPs, spreadsheets, and entities into one trusted financial view in days, without replacing a single system.",
  secondaryCta: {
    label: "See how it works",
    href: "#how-it-works",
  },
  /** Screen reader description of the laptop diagram, which is otherwise decorative. */
  diagramLabel:
    "Diagram: tangled inputs flow into the Plainflow dashboard and leave as four clean, parallel outputs",
} as const;

/**
 * Messy inputs on the left of the laptop. The same list feeds the
 * "Data sources" panel on the dashboard and the mobile diagram.
 */
export const heroSources: HeroFlowItem[] = [
  { label: "ERP systems", icon: "database" },
  { label: "Spreadsheets", icon: "spreadsheet" },
  { label: "Legacy systems", icon: "server" },
  { label: "Multiple entities", icon: "layers" },
];

/** Clean outcomes on the right of the laptop. */
export const heroOutcomes: HeroFlowItem[] = [
  { label: "Consolidated P&L", icon: "bar-chart" },
  { label: "Board-ready reports", icon: "presentation" },
  { label: "Audit-ready numbers", icon: "shield-check" },
  { label: "Close in days", icon: "calendar-check" },
];

/**
 * Everything shown on the laptop screen. Change a value here and the dashboard,
 * its count-up animation and the mobile diagram all follow.
 */
export const heroDashboard: HeroDashboardContent = {
  title: "Consolidated financials",
  badge: "Sample data",
  sidebar: ["Home", "Consolidation", "Reporting", "Entities", "Data sources", "AI insights"],
  sidebarSourcesItem: "Data sources",
  metrics: [
    { label: "Revenue", value: 24.8, prefix: "$", suffix: "M", decimals: 1 },
    { label: "Expenses", value: 18.6, prefix: "$", suffix: "M", decimals: 1 },
    { label: "Net profit", value: 6.2, prefix: "$", suffix: "M", decimals: 1 },
  ],
  entities: {
    title: "Entity performance",
    total: 36,
    unit: "entities",
  },
  sources: {
    title: "Data sources",
    reconciledLabel: "Reconciled",
    pendingLabel: "Unreconciled",
  },
  status: {
    waiting: "Waiting on {total} sources",
    inProgress: "Reconciling · {done} of {total} sources",
    complete: "Consolidated in 3 days",
  },
};

/** Trust strip under the hero. Numbers count up when the page loads. */
export const heroProof: HeroProofContent = {
  stats: [
    { value: 36, label: "entities," },
    { value: 8, label: "countries," },
  ],
  statsEnding: "one report",
  claims: [
    { icon: "clock", text: "Weeks to days" },
    { icon: "shield-check", code: "SOC2", text: "compliant" },
  ],
};
