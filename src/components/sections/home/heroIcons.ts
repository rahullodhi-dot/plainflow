import {
  CalendarCheck,
  ChartNoAxesColumn,
  Cloud,
  Database,
  GitMerge,
  Layers,
  Lock,
  Presentation,
  Server,
  Sheet,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import type { HeroIconKey } from "@/types";

/**
 * Maps the icon keys used in the hero data to Lucide icons.
 * Data files stay plain strings, so they can later come from a CMS.
 */
export const heroIcons: Record<HeroIconKey, LucideIcon> = {
  database: Database,
  spreadsheet: Sheet,
  server: Server,
  layers: Layers,
  "bar-chart": ChartNoAxesColumn,
  presentation: Presentation,
  "shield-check": ShieldCheck,
  "calendar-check": CalendarCheck,
  cloud: Cloud,
  lock: Lock,
  trace: GitMerge,
};
