import { siteConfig } from "@/config/site";
import type { FooterContent, NavItem } from "@/types";

/**
 * Primary navigation, shared by the desktop nav and the mobile menu.
 * Order and labels follow the prototype header.
 */
export const mainNavigation: NavItem[] = [
  { label: "Product & Solutions", href: "/product-and-solutions" },
  {
    label: "Case studies",
    href: "/case-studies",
    // One link per sector. Customers are never named, so labels describe the industry.
    // Kept as plain links: importing the case study data would send it all to the browser.
    children: [
      {
        label: "All case studies",
        href: "/case-studies",
        description: "Every customer story in one place",
        icon: "book-open",
      },
      {
        label: "Real estate",
        href: "/case-studies/real-estate-fund-reporting",
        description: "Quarterly investor reporting",
        icon: "building",
      },
      {
        label: "Manufacturing",
        href: "/case-studies/manufacturing-inventory-valuation",
        description: "Inventory valuation and cash",
        icon: "factory",
      },
      {
        label: "Media services",
        href: "/case-studies/media-services-client-profitability",
        description: "Payroll and client profitability",
        icon: "megaphone",
      },
      {
        label: "Medical technology",
        href: "/case-studies/medtech-multi-entity-consolidation",
        description: "Multi-entity consolidation",
        icon: "stethoscope",
      },
      {
        label: "SaaS",
        href: "/case-studies/saas-month-end-close",
        description: "Month-end close and finance operations",
        icon: "cloud",
      },
    ],
  },
  {
    label: "Resources",
    href: "/cfo-guides",
    children: [
      {
        label: "CFO Guides",
        href: "/cfo-guides",
        description: "Practical reading for finance leaders",
        icon: "book-open",
      },
      {
        label: "Founder Talks",
        href: "/videos",
        description: "Explainers and quick takes from our founder",
        icon: "video",
      },
      {
        label: "FAQ",
        href: "/faq",
        description: "Quick answers to common questions",
        icon: "help-circle",
      },
    ],
  },
  {
    label: "Blog",
    href: "/blog",
    menuStyle: "featured",
    menuLabels: {
      featured: "Featured",
      featuredCta: "Read the article",
      list: "Latest reading",
    },
    // Short names for the published articles, in reading order. The first one is the
    // featured card. Add a line here when a new article goes live. Kept as plain links,
    // because importing the blog data would send every article's text to the browser
    // with the homepage header.
    children: [
      {
        label: "A new CFO’s first 100 days",
        href: "/blog/new-cfo-first-100-days",
        category: "CFO role",
        image: "/images/blog/new-cfo-100-days.jpg",
      },
      { label: "The cost of a slow close", href: "/blog/cost-of-slow-month-end-close", category: "Month-end close" },
      { label: "Why AI pilots fail in finance", href: "/blog/why-ai-pilots-fail-in-finance", category: "AI in finance" },
      {
        label: "Can AI be trusted with numbers?",
        href: "/blog/can-ai-be-trusted-with-financial-numbers",
        category: "AI in finance",
      },
      { label: "Open vs. closed AI models", href: "/blog/open-vs-closed-ai", category: "AI in finance" },
    ],
    allLink: { label: "View all articles", href: "/blog" },
  },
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
      { label: "Consolidation and intercompany", href: "/product-and-solutions#uc-interco" },
      { label: "Financial statements and disclosures", href: "/product-and-solutions#uc-audit" },
      { label: "Reconciliation and close", href: "/product-and-solutions#uc-close" },
      { label: "Payables, payroll and treasury", href: "/product-and-solutions" },
      { label: "Management and investor reporting", href: "/product-and-solutions#uc-board" },
    ],
  },
  // Privacy and Terms from the copy doc are left out until those pages exist
  company: {
    title: "Company",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Case studies", href: "/case-studies" },
      { label: "FAQ", href: "/faq" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/#contact" },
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
    { label: "Plainflow on LinkedIn", href: "https://www.linkedin.com/company/plainflow-ai/", icon: "linkedin" },
    { label: "Plainflow on YouTube", href: "https://www.youtube.com/@PlainflowAI", icon: "youtube" },
  ],
};
