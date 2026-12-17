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
  {
    label: "Blog",
    href: "/blog",
    // Short names for the published articles. Add a line here when a new article goes live.
    // Kept as plain links, because importing the blog data would send every article's text
    // to the browser with the homepage header.
    children: [
      { label: "All articles", href: "/blog" },
      { label: "Open vs. closed AI", href: "/blog/open-vs-closed-ai" },
      { label: "Why AI pilots fail in finance", href: "/blog/why-ai-pilots-fail-in-finance" },
      { label: "A new CFO’s first 100 days", href: "/blog/new-cfo-first-100-days" },
      { label: "The cost of a slow close", href: "/blog/cost-of-slow-month-end-close" },
      { label: "Can AI be trusted with numbers?", href: "/blog/can-ai-be-trusted-with-financial-numbers" },
    ],
  },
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
