import { siteConfig } from "@/config/site";
import type { FooterContent, NavItem } from "@/types";

/**
 * Primary navigation, shared by the desktop nav and the mobile menu.
 * Order and labels follow the prototype header.
 */
export const mainNavigation: NavItem[] = [
  { label: "Product & Solutions", href: "/product-and-solutions" },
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

/**
 * Global footer columns and metadata.
 * Sourced directly from Footer.dc.html in the design prototype.
 */
export const footerContent: FooterContent = {
  tagline: "Complexity untangled.",
  description:
    "AI-first financial consolidation for large, multi-entity organizations.",
  services: {
    title: "Services",
    links: [
      { label: "Financial insights", href: "/product-and-solutions" },
      { label: "Automated consolidations", href: "/product-and-solutions" },
      { label: "Data analysis", href: "/product-and-solutions" },
      { label: "Enterprise AI solutions", href: "/product-and-solutions" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  contact: {
    title: "Get in touch",
    ctaLabel: "Book a demo",
    ctaHref: siteConfig.bookDemoHref,
    email: "info@plainflow.ai",
  },
  copyright: "© 2026 Plainflow",
  compliance: {
    code: "SOC 2",
    text: "compliant",
  },
  social: [],
};
