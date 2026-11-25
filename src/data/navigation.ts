import type { NavItem } from "@/types";

/**
 * Primary navigation, shared by the desktop nav and the mobile menu.
 * Order and labels follow the prototype header.
 */
export const mainNavigation: NavItem[] = [
  { label: "Product & Solutions", href: "/solutions" },
  { label: "Case studies", href: "/case-studies" },
  {
    label: "Resources",
    href: "/cfo-guides",
    children: [
      { label: "CFO Guides", href: "/cfo-guides" },
      { label: "Videos", href: "/videos" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];
