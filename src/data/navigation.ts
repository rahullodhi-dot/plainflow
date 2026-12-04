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
  tagline: "Consolidation, reporting and automation for multi-entity groups.",
  description:
    "AI agents that run inside your systems and handle the exceptions your procedure never mentioned.",
  services: {
    title: "Services",
    links: [
      { label: "Consolidation and intercompany", href: "/product-and-solutions" },
      { label: "Financial statements and disclosures", href: "/product-and-solutions" },
      { label: "Reconciliation and close", href: "/product-and-solutions" },
      { label: "Payables, payroll and treasury", href: "/product-and-solutions" },
      { label: "Management and investor reporting", href: "/product-and-solutions" },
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
  copyright: "© 2026 Plainflow Solutions Pte. Ltd. Singapore.",
  compliance: {
    code: "SOC 2 Type II",
    text: "compliant",
  },
  social: [
    { label: "Plainflow on LinkedIn", href: "https://www.linkedin.com/company/plainflow-ai", icon: "linkedin" },
    { label: "Plainflow on YouTube", href: "https://youtube.com/@PlainflowAI", icon: "youtube" },
  ],
};
