import { siteConfig } from "@/config/site";
import type { SolutionsPageContent } from "@/types";

/**
 * Solutions page copy and structure.
 * Sourced from Solutions.dc.html and SolutionsR.dc.html in the design prototype,
 * preserving working case study routes in this repository.
 *
 * Content is kept strictly separate from UI components per AGENTS.md.
 */
export const solutionsContent: SolutionsPageContent = {
  metadata: {
    title: "Product & Solutions | Plainflow",
    description:
      "Plainflow handles the exceptions, workarounds and judgment calls behind every close. Connect your ERPs, spreadsheets and entities into one trusted flow.",
  },
  hero: {
    eyebrow: "Product & Solutions · Use cases",
    title: {
      line1: "The SOP covers the 80%.",
      line2: "We handle the",
      line3: "messy 20%.",
    },
    description: [
      "Your SOP (Standard Operating Procedure) isn’t how finance really works. It documents the process. It doesn’t document the exceptions, the workarounds, the judgment calls or the vendor quirks that your finance team has learned to navigate over the years.",
      "That’s the other messy 20%. And it’s probably the most valuable knowledge in your finance operation.",
      "Plainflow makes financial operations not only automated but understood, documented and repeatable so you can scale. Pick the problem you’re solving.",
    ],
    cta: {
      label: "See customer stories",
      href: "/case-studies",
    },
    quickSolveHeading: "I need to solve…",
  },
  relatedLabel: "Related:",
  useCases: [
    {
      id: "uc-close",
      number: "01",
      title: "Consolidation & close",
      tag: "Consolidation & close",
      heading: "One close across every entity.",
      description:
        "Every entity closes at its own pace, and group numbers arrive weeks late.",
      steps: [
        "Connect every ERP and spreadsheet",
        "Map to one chart of accounts",
        "Close and report from one view",
      ],
      outcome: {
        linkText: "Medical technology group · 35 companies, 10 countries",
        linkHref: "/case-studies/medtech-multi-entity-consolidation",
      },
      related: ["uc-board", "uc-interco", "uc-data"],
      image: "/images/solutions/01-consolidation.jpg",
      imageAlt:
        "ERP, spreadsheet and ledger screens flowing into one consolidated report",
      imageWidth: 1402,
      imageHeight: 1122,
    },
    {
      id: "uc-interco",
      number: "02",
      title: "Intercompany & FX",
      tag: "Intercompany & FX",
      heading: "Intercompany, matched. Currencies, translated.",
      description:
        "Two currencies, a month apart, reconciled by hand before every close.",
      steps: [
        "Match balances across every entity",
        "Eliminate and translate inside the close",
        "Flag only the real exceptions",
      ],
      outcome: {
        linkText: "Medical technology group · intercompany matched across 48 sets of books",
        linkHref: "/case-studies/medtech-multi-entity-consolidation",
      },
      related: ["uc-close", "uc-audit"],
      image: "/images/solutions/02-intercompany.jpg",
      imageAlt:
        "Entity A and Entity B ledgers in two currencies, matched line by line with one exception flagged",
      imageWidth: 1200,
      imageHeight: 960,
    },
    {
      id: "uc-board",
      number: "03",
      title: "Management & board reporting",
      tag: "Management & board reporting",
      heading: "Board-ready, without the scramble.",
      description:
        "Management reports are rebuilt by hand every month, division by division.",
      steps: [
        "One source of truth for every division",
        "Consistent reporting across the group",
        "Board packet built from the same view",
      ],
      outcome: {
        linkText: "Medical technology group · 70% faster reporting across divisions",
        linkHref: "/case-studies/medtech-multi-entity-consolidation",
      },
      related: ["uc-close", "uc-data"],
      image: "/images/solutions/03-reporting.jpg",
      imageAlt: "All divisions flowing into one board packet",
      imageWidth: 1200,
      imageHeight: 960,
    },
    {
      id: "uc-audit",
      number: "04",
      title: "IPO & audit readiness",
      tag: "IPO & audit readiness",
      heading: "Every figure traced to source.",
      description:
        "An auditor asks where a number came from, and the answer lives in one spreadsheet.",
      steps: [
        "Every figure computed from its source",
        "Every process documented",
        "Nothing published that can’t be traced",
      ],
      outcome: {
        linkText: "Medical technology group · preparing for IPO",
        linkHref: "/case-studies/medtech-multi-entity-consolidation",
      },
      related: ["uc-board", "uc-close"],
      image: "/images/solutions/04-audit.jpg",
      imageAlt: "A report line traced to the matching invoice, both showing 4,250",
      imageWidth: 1200,
      imageHeight: 960,
    },
    {
      id: "uc-data",
      number: "05",
      title: "Data ingestion & consistency",
      tag: "Data ingestion & consistency",
      heading: "Clarity from messy data.",
      description:
        "Every system describes the same transaction a little differently.",
      steps: [
        "Connect the systems feeding finance",
        "Map every field to one definition",
        "Feed the ledger clean data",
      ],
      outcome: {
        linkText: "Media services company · payroll from seven countries in one format",
        linkHref: "/case-studies/media-services-client-profitability",
      },
      related: ["uc-close", "uc-risk"],
      image: "/images/solutions/05-data.jpg",
      imageAlt:
        "Three source systems with different field names feeding one clean ledger",
      imageWidth: 1200,
      imageHeight: 960,
    },
    {
      id: "uc-risk",
      number: "06",
      title: "Real-time risk & fraud",
      tag: "Real-time risk & fraud",
      heading: "Risk, caught as it happens.",
      description:
        "By the time a pattern shows up in a report, the loss has happened.",
      steps: [
        "Monitor every market continuously",
        "See unusual patterns as live alerts",
        "Finance and risk share one view",
      ],
      outcome: {
        linkText: "Specialty chemicals manufacturer · duplicate payments caught before release",
        linkHref: "/case-studies/manufacturing-inventory-valuation",
      },
      related: ["uc-data", "uc-audit"],
      image: "/images/solutions/06-risk.jpg",
      imageAlt:
        "Market activity chart with a live alert on a sudden spike, shared by finance and risk",
      imageWidth: 1200,
      imageHeight: 960,
    },
  ],
  productShowcase: {
    eyebrow: "See the product",
    title: "Your group, on one screen.",
    caption: "Screens show sample data.",
    items: [
      {
        id: "overview",
        title: "Overview",
        description:
          "The whole group in one view: revenue, EBITDA and net profit.",
        image: "/images/solutions/product-overview.webp",
        imageAlt: "Overview screen in Plainflow, sample data",
      },
      {
        id: "close",
        title: "Close",
        description: "Every close task on one timeline, agents and people.",
        image: "/images/solutions/product-close.webp",
        imageAlt: "Close screen in Plainflow, sample data",
      },
      {
        id: "trace",
        title: "Trace to source",
        description: "Follow any figure back to the invoice behind it.",
        image: "/images/solutions/product-trace.webp",
        imageAlt: "Trace to source screen in Plainflow, sample data",
      },
      {
        id: "board-pack",
        title: "Board packet",
        description: "Statements and commentary, ready as PDF or PowerPoint.",
        image: "/images/solutions/product-board-pack.webp",
        imageAlt: "Board packet screen in Plainflow, sample data",
      },
      {
        id: "cash",
        title: "Cash",
        description: "Thirteen weeks ahead, across every currency.",
        image: "/images/solutions/product-cash.webp",
        imageAlt: "Cash screen in Plainflow, sample data",
      },
      {
        id: "ask",
        title: "Ask Plainflow",
        description: "Ask in plain words. Every answer cites its ledger lines.",
        image: "/images/solutions/product-ask.webp",
        imageAlt: "Ask Plainflow screen in Plainflow, sample data",
      },
    ],
  },
  pillars: {
    eyebrow: "How Plainflow works",
    title: {
      lead: "How Plainflow ",
      highlight: "works.",
    },
    description: "The same three steps sit under every use case.",
    understandChips: [
      "SOPs",
      "ERPs",
      "Spreadsheets",
      "Emails",
      "Exceptions",
      "Know-how",
    ],
    automateRows: ["Connect", "Reconcile", "Resolve"],
    controlChecks: [
      "Traced to source",
      "Approved by your team",
      "Logged and owned",
    ],
    items: [
      {
        step: "01",
        title: "Understand",
        lead: "Learn how finance actually operates.",
        description:
          "Capture existing processes, exceptions, business rules and institutional knowledge.",
      },
      {
        step: "02",
        title: "Automate",
        lead: "Turn that understanding into AI-powered workflows.",
        description:
          "Connect systems, reconcile data, resolve exceptions and automate repeatable tasks.",
      },
      {
        step: "03",
        title: "Control",
        lead: "Keep people accountable and the business in control.",
        description:
          "Approve actions, trace every number, retain the logic and own the data.",
      },
    ],
  },
  faq: {
    eyebrow: "Frequently asked",
    title: "Straight answers.",
    subtitle:
      "If it can’t be traced, it isn’t published. That goes for our answers too.",
    card: {
      title: "Don’t see yours?",
      description: "Browse every question we get asked.",
      allQuestionsLabel: "All questions",
      allQuestionsHref: "/faq",
    },
    items: [
      {
        id: "what",
        number: "01",
        question: "What does Plainflow do?",
        answer:
          "Plainflow brings your ERPs, spreadsheets and entities into one trusted financial view, then automates the close and reporting around how your finance team actually works, including the exceptions.",
      },
      {
        id: "erp",
        number: "02",
        question: "Do we have to replace our ERP or existing systems?",
        answer:
          "No. Plainflow connects to the ERPs, spreadsheets and legacy systems you already run and works alongside them. Nothing gets ripped out.",
      },
      {
        id: "systems",
        number: "03",
        question: "Which systems can Plainflow connect to?",
        answer:
          "ERP systems, spreadsheets and legacy systems, across multiple entities. If you rely on a specific system, ask on your call and we’ll confirm how it connects.",
      },
      {
        id: "agents",
        number: "04",
        question: "What does “AI agents” mean at Plainflow?",
        answer:
          "Once Plainflow understands how your finance processes really run, it turns that understanding into tailored automations and AI agents. They run in your environment, on your data, and every output is traced to its source.",
      },
      {
        id: "data",
        number: "05",
        question: "Where does our data live?",
        answer:
          "In your own environment. Plainflow’s automations run on your data, inside your infrastructure, with full auditability and control. Your data. Your environment. Yours to keep.",
      },
      {
        id: "time",
        number: "06",
        question: "How long until we see results?",
        answer:
          "Customers have moved their close from weeks to days. How fast you get there depends on how many entities and systems you run; we map that with you on the first call.",
      },
    ],
  },
  cta: {
    eyebrow: "Your use case",
    title: "Bring us your messiest close.",
    subtitle:
      "A 30-minute walkthrough on a structure like yours. Messy parts included.",
    primaryCta: {
      label: "Book a demo",
      href: siteConfig.bookDemoHref,
    },
  },
};
