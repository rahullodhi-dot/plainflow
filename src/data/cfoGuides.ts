import type { CfoGuidesPageContent } from "@/types";

/**
 * CFO Guides page copy and structure.
 * Sourced directly from CFOGuides.dc.html in the design prototype.
 *
 * Content is kept strictly separate from UI components per AGENTS.md.
 */
export const cfoGuidesContent: CfoGuidesPageContent = {
  metadata: {
    title: "CFO Guides & Playbooks | Plainflow",
    description:
      "Practical playbooks for finance leaders running multi-entity organisations. Close faster, consolidate with confidence and report to the board in days, not weeks.",
  },
  hero: {
    eyebrow: "Resources · CFO Guides",
    title: {
      lead: "Clear thinking for",
      highlight: "complex finance.",
    },
    description:
      "Practical playbooks for finance leaders running multi-entity organisations. Close faster, consolidate with confidence and report to the board in days, not weeks.",
    stats: {
      guidesCount: 7,
      guidesLabel: "In-depth guides",
      topicsCount: 5,
      topicsLabel: "Finance topics",
      updatedBadge: "Updated for Q4 2026",
    },
  },
  featured: {
    badge: "Featured field guide",
    title: "A CFO’s guide to designing the new AI finance stack",
    description:
      "Open versus closed. Vendor-hosted versus private. A practical way to decide which workloads need speed, which need control, and how to keep a close you can defend.",
    edition: "Edition 02",
    format: "PDF · 18 pages",
    sectionsCount: "10 sections",
    coverImage: "/images/cfo-guides/featured-guide.jpg",
    primaryCta: {
      label: "Read the guide",
    },
    secondaryCta: {
      label: "Download PDF",
    },
  },
  library: {
    eyebrow: "The library",
    title: "Every guide, one place.",
    searchPlaceholder: "Search guides",
    categories: [
      "All",
      "Close",
      "Consolidation",
      "Reporting",
      "Audit & IPO",
      "AI in finance",
    ],
    guides: [
      {
        id: "month-end-close",
        number: "01",
        title: "The month-end close, without the scramble",
        description:
          "A practical framework for running a calm, repeatable close across every entity.",
        category: "Close",
        format: "Guide",
        pages: 24,
        readTime: "12 min read",
        image: "/images/cfo-guides/guide-month-end-close.jpg",
        pdfUrl: "/documents/Plainflow-CFO-Field-Guide.pdf",
      },
      {
        id: "intercompany-eliminations",
        number: "02",
        title: "Intercompany eliminations, explained",
        description:
          "How to match, net and eliminate intercompany balances across entities and currencies.",
        category: "Consolidation",
        format: "Explainer",
        pages: 16,
        readTime: "9 min read",
        image: "/images/cfo-guides/guide-intercompany-eliminations.jpg",
        pdfUrl: "/documents/Plainflow-CFO-Field-Guide.pdf",
      },
      {
        id: "ipo-ready",
        number: "03",
        title: "Getting your consolidation IPO-ready",
        description:
          "What auditors and boards expect from your numbers, and how to be ready early.",
        category: "Audit & IPO",
        format: "Playbook",
        pages: 32,
        readTime: "15 min read",
        image: "/images/cfo-guides/guide-ipo-ready.jpg",
        pdfUrl: "/documents/Plainflow-CFO-Field-Guide.pdf",
      },
      {
        id: "fx-translation",
        number: "04",
        title: "FX translation without the spreadsheet",
        description:
          "Rates, translation methods and CTA, set up once and applied the same way every month.",
        category: "Consolidation",
        format: "Guide",
        pages: 14,
        readTime: "8 min read",
        image: "/images/cfo-guides/guide-fx-translation.jpg",
        pdfUrl: "/documents/Plainflow-CFO-Field-Guide.pdf",
      },
      {
        id: "board-ready-reports",
        number: "05",
        title: "Building board-ready reports",
        description:
          "The structure, cadence and handful of views a board actually reads.",
        category: "Reporting",
        format: "Template",
        pages: 20,
        readTime: "10 min read",
        image: "/images/cfo-guides/guide-board-ready-reports.jpg",
        pdfUrl: "/documents/Plainflow-CFO-Field-Guide.pdf",
      },
      {
        id: "ai-finance-function",
        number: "06",
        title: "AI in the finance function: where to start",
        description:
          "First use cases, data foundations, and how to keep your controls intact.",
        category: "AI in finance",
        format: "Guide",
        pages: 22,
        readTime: "11 min read",
        image: "/images/cfo-guides/guide-ai-finance.jpg",
        pdfUrl: "/documents/Plainflow-CFO-Field-Guide.pdf",
      },
    ],
  },
  newsletter: {
    eyebrow: "The Plainflow Dispatch",
    title: "Every two weeks: one idea on multi-entity finance.",
    description:
      "One idea on multi-entity finance, one teardown of a real close, zero fluff. Join 3,200+ finance leaders.",
    privacyNote: "Unsubscribe any time. We never share your email.",
    buttonLabel: "Subscribe",
  },
  faq: {
    eyebrow: "Frequently asked",
    title: "Straight answers.",
    subtitle:
      "If it can’t be traced, it isn’t published. That goes for our answers too.",
    card: {
      title: "Still have a question?",
      description: "Ask Naveen directly on a 30-minute call.",
      buttonLabel: "Book a demo",
      buttonHref: "/book-a-demo",
      allQuestionsLabel: "All questions →",
      allQuestionsHref: "/faq",
    },
    items: [
      {
        id: "free",
        number: "01",
        question: "Are the CFO Guides free?",
        answer: "Yes. Every CFO Guide is free to read.",
      },
      {
        id: "writer",
        number: "02",
        question: "Who writes the guides and blog?",
        answer:
          "Plainflow’s finance team, drawing on what we see working alongside multi-entity finance teams.",
      },
      {
        id: "share",
        number: "03",
        question: "Can I share a guide with my team?",
        answer: "Yes. Download the PDF and pass it on.",
      },
      {
        id: "what",
        number: "04",
        question: "What does Plainflow do?",
        answer:
          "Plainflow brings your ERPs, spreadsheets and entities into one trusted financial view, then automates the close and reporting around how your finance team actually works, including the exceptions.",
      },
      {
        id: "start",
        number: "05",
        question: "How does an engagement start?",
        answer:
          "With a conversation about how your finance team really works: your entities, systems, exceptions and workarounds. Book a 30-minute call with Naveen to begin.",
      },
    ],
  },
};
