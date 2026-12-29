import {
  BookOpen,
  Building2,
  CircleHelp,
  Cloud,
  Factory,
  Megaphone,
  SquarePlay,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

import type { NavIconKey } from "@/types";

/** Maps the icon keys used in src/data/navigation.ts to Lucide icons for the desktop dropdowns. */
export const navIcons: Record<NavIconKey, LucideIcon> = {
  "book-open": BookOpen,
  video: SquarePlay,
  "help-circle": CircleHelp,
  building: Building2,
  factory: Factory,
  megaphone: Megaphone,
  stethoscope: Stethoscope,
  cloud: Cloud,
};
