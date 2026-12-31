import { siteConfig } from "@/config/site";
import { keepTogether } from "@/lib/format";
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
    menuLabels: {
      featured: "Featured story",
      featuredCta: "Read the story",
      list: "Customer stories",
    },
    // The first story is the featured card. Customers are never named, so each one shows
    // its sector. Kept as plain links: importing the case study data would send it all
    // to the browser.
    children: [
      {
        label: "Consolidation across 35 companies",
        mobileLabel: "Medical technology",
        href: "/case-studies/medtech-multi-entity-consolidation",
        category: "Medical technology group",
        description: "Financial reporting time fell by 70% across the group.",
        illustration: "consolidation",
      },
      {
        label: "75% faster inventory valuation",
        mobileLabel: "Manufacturing",
        href: "/case-studies/manufacturing-inventory-valuation",
        category: "Manufacturing",
        description: "Without replacing the ERP",
      },
      {
        label: "Margin reports in 30 minutes",
        mobileLabel: "Media services",
        href: "/case-studies/media-services-client-profitability",
        category: "Media services",
        description: "Down from three to five days",
      },
      {
        label: "Investor reporting, traced to source",
        mobileLabel: "Real estate",
        href: "/case-studies/real-estate-fund-reporting",
        category: "Real estate",
        description: "Automated quarterly investor reports",
      },
      {
        label: "A controlled month-end close",
        mobileLabel: "SaaS",
        href: "/case-studies/saas-month-end-close",
        category: "SaaS",
        description: "Five connected finance workflows",
      },
    ],
    allLink: { label: "View all case studies", href: "/case-studies" },
  },
  {
    label: "Resources",
    href: "/cfo-guides",
    menuLabels: {
      featured: "Featured guide",
      featuredCta: "Read the guide",
    },
    // The first guide is the featured card, the rest are three columns of direct links.
    // `?talk=` and `?question=` open that video or answer: use the ids from videos.ts and
    // faq.ts, and keep the titles the same as there.
    children: [
      {
        label: "A CFO’s guide to designing the new AI finance stack",
        mobileLabel: "Guide: the new AI finance stack",
        href: "/cfo-guides#ai-finance-stack",
        description: "Free · 13-page PDF",
        illustration: "guide",
      },
      {
        label: "CFO Guides",
        href: "/cfo-guides",
        description: "Practical reading for finance leaders",
        column: {
          icon: "guides",
          links: [
            {
              label: "The CFO’s guide to evaluating AI partners",
              href: "/cfo-guides#evaluating-ai-partners",
              note: "Free · 10-page PDF",
            },
          ],
          allLabel: "All CFO guides",
        },
      },
      {
        label: "Founder Talks",
        href: "/videos",
        description: "Explainers and quick takes",
        column: {
          icon: "talks",
          links: [
            { label: "What every finance person should know", href: "/videos?talk=L1", category: "Explainer" },
            { label: "What is the right AI finance stack today?", href: "/videos?talk=L2", category: "Explainer" },
          ],
          allLabel: "All founder talks",
        },
      },
      {
        label: "FAQs",
        href: "/faq",
        description: "Quick answers to common questions",
        column: {
          icon: "questions",
          links: [
            { label: "What does Plainflow do?", href: "/faq?question=what" },
            { label: "Do we have to replace our ERP?", href: "/faq?question=erp" },
            { label: "Where does our data live?", href: "/faq?question=data" },
          ],
          allLabel: "All FAQs",
        },
      },
    ],
  },
  {
    label: "Blog",
    href: "/blog",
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

// The question the "Ask AI about Plainflow" links type into each assistant
const askAiQuestion = encodeURIComponent(
  `Summarize what Plainflow (${siteConfig.url}) is, who it is built for, and how it helps finance teams with several entities consolidate and report without replacing their ERP.`,
);

/**
 * Global footer columns and metadata.
 * Sourced directly from Footer.dc.html in the design prototype.
 */
export const footerContent: FooterContent = {
  tagline: `Consolidation, reporting and automation for ${keepTogether("multi-entity")} groups.`,
  description:
    "AI agents that run inside your systems and handle the exceptions your procedure never mentioned.",
  services: {
    title: "Services",
    links: [
      { label: "Consolidation and intercompany", href: "/product-and-solutions#uc-interco" },
      { label: "Financial statements and disclosures", href: "/product-and-solutions#uc-audit" },
      { label: "Reconciliation and close", href: "/product-and-solutions#uc-close" },
      // No section of its own on the product page, so it opens the story that covers this work
      { label: "Payables, payroll and treasury", href: "/case-studies/media-services-client-profitability" },
      { label: "Management and investor reporting", href: "/product-and-solutions#uc-board" },
    ],
  },
  // Privacy and Terms from the copy doc are left out until those pages exist
  company: {
    title: "Company",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Case studies", href: "/case-studies" },
      { label: "FAQs", href: "/faq" },
      { label: "About", href: "/about" },
      // Opens a new email to the same address as contact.email below
      { label: "Contact", href: "mailto:info@plainflow.ai" },
    ],
  },
  askAi: {
    title: "Ask AI about Plainflow",
    links: [
      { label: "ChatGPT", href: `https://chatgpt.com/?q=${askAiQuestion}` },
      { label: "Claude", href: `https://claude.ai/new?q=${askAiQuestion}` },
      // udm=50 is Google's AI search, which runs on Gemini. The Gemini app itself has no
      // documented way to open with a question typed in.
      { label: "Google AI", href: `https://www.google.com/search?udm=50&q=${askAiQuestion}` },
      { label: "Perplexity", href: `https://www.perplexity.ai/search/new?q=${askAiQuestion}` },
    ],
  },
  contact: {
    title: "Get in touch",
    emailLabel: "Contact us",
    email: "info@plainflow.ai",
    address: ["7701 Highway 41N,", "Evansville, IN 47725"],
  },
  copyright: "© 2026 Plainflow Solutions Pte. Ltd. Singapore.",
  compliance: {
    code: "SOC 2 Type II",
    text: "compliant.",
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/plainflow-ai/", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/plainflow_ai/", icon: "instagram" },
    { label: "YouTube", href: "https://www.youtube.com/@Plainflow_AI", icon: "youtube" },
  ],
};
