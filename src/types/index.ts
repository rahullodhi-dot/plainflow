/** A single link in the site navigation. */
export interface NavLink {
  label: string;
  href: string;
}

/**
 * A top-level navigation item. When `children` is present the item
 * renders as a dropdown on desktop and as a nested list on mobile.
 */
export interface NavItem extends NavLink {
  children?: NavLink[];
}

/*
  Hero dashboard content. Kept as plain serialisable data (icons are string keys,
  not components) so the same shape can later be returned by an API or CMS.
*/

/** Icon keys the hero knows how to draw. Mapped to real icons in the UI layer. */
export type HeroIconKey =
  | "database"
  | "spreadsheet"
  | "server"
  | "layers"
  | "bar-chart"
  | "presentation"
  | "shield-check"
  | "calendar-check"
  | "clock";

/** A labelled item with an icon, used for data sources and outcomes. */
export interface HeroFlowItem {
  label: string;
  icon: HeroIconKey;
}

/** A headline figure on the dashboard, such as Revenue $24.8M. */
export interface DashboardMetric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  /** Digits after the decimal point when the value is shown. */
  decimals: number;
}

/** The trust strip under the hero: counted stats first, then short claims with icons. */
export interface HeroProofContent {
  /** Numbers that count up, each followed by its word, e.g. 36 "entities,". */
  stats: { value: number; label: string }[];
  /** Words after the last stat, e.g. "one report". */
  statsEnding: string;
  claims: {
    icon: HeroIconKey;
    /** Optional part shown in the monospace font, e.g. "SOC2". */
    code?: string;
    text: string;
  }[];
}

export interface HeroDashboardContent {
  title: string;
  badge: string;
  /** Sidebar menu inside the laptop screen. The first item shows as active. */
  sidebar: string[];
  /** Sidebar item that highlights while a data source chip is hovered. */
  sidebarSourcesItem: string;
  metrics: DashboardMetric[];
  entities: {
    title: string;
    total: number;
    unit: string;
  };
  sources: {
    title: string;
    reconciledLabel: string;
    pendingLabel: string;
  };
  status: {
    /** Shown before any source has started reconciling. {total} is replaced. */
    waiting: string;
    /** Shown while reconciling. {done} and {total} are replaced. */
    inProgress: string;
    /** Shown once everything is reconciled. */
    complete: string;
  };
}
