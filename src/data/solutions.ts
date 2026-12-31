import { siteConfig } from "@/config/site";
import { pickFaq } from "@/data/faq";
import { footerContent } from "@/data/navigation";
import { keepTogether } from "@/lib/format";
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
    title: "Product & Solutions",
    description:
      "Plainflow handles the exceptions, workarounds and judgment calls behind every close. Connect your ERPs, spreadsheets and entities into one trusted flow.",
  },
  hero: {
    eyebrow: "Product & Solutions · Use cases",
    title: {
      line1: "The SOP covers the 80%.",
      line2: "We handle the messy 20%.",
    },
    description: [
      "Your SOP (Standard Operating Procedure) isn’t how finance really works. It documents the process. It doesn’t document the exceptions, the workarounds, the judgment calls or the vendor quirks that your finance team has learned to navigate over the years.",
      "That’s the other messy 20%. And it’s probably the most valuable knowledge in your finance operation.",
      "Plainflow makes financial operations not only automated but understood, documented and repeatable so you can scale.",
    ],
    quickSolve: {
      heading: "Pick your biggest problem.",
      contactLink: { label: "Contact us", href: `mailto:${footerContent.contact.email}` },
      text: " if you don’t see your biggest problem here. Plainflow can automate any workflow in your business, leveraging your data, in your environment, with your team in control.",
    },
  },
  messyPartLabel: "The messy part",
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
        linkText: "See how a medical technology group did it",
        linkHref: "/case-studies/medtech-multi-entity-consolidation",
      },
      related: ["uc-interco", "uc-board"],
      image: "/images/solutions/uc-consolidation.webp",
      imageAlt:
        "An ERP, a spreadsheet and a ledger flowing into one consolidated report",
      imageWidth: 1680,
      imageHeight: 1344,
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
      related: ["uc-close", "uc-data"],
      image: "/images/solutions/uc-intercompany.webp",
      imageAlt:
        "Entity A and Entity B ledgers in two currencies, matched line by line with one exception flagged",
      imageWidth: 1680,
      imageHeight: 1344,
    },
    {
      id: "uc-board",
      number: "03",
      title: "Management & board reporting",
      tag: "Management & board reporting",
      heading: "Board-ready, without the scramble.",
      description:
        "Management packets are rebuilt by hand every month, division by division.",
      steps: [
        "One source of truth for every division",
        "Consistent reporting across the group",
        "Board packet built from the same view",
      ],
      outcome: {
        linkText: "See how a media services company did it",
        linkHref: "/case-studies/media-services-client-profitability",
      },
      related: ["uc-close", "uc-audit"],
      image: "/images/solutions/uc-board-packet.webp",
      imageAlt: "All divisions flowing into one board packet",
      imageWidth: 1680,
      imageHeight: 1344,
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
        linkText: "See how a real estate fund manager did it",
        linkHref: "/case-studies/real-estate-fund-reporting",
      },
      related: ["uc-board", "uc-data"],
      image: "/images/solutions/uc-audit.webp",
      imageAlt: "A report line traced to the matching invoice, both showing 4,250",
      imageWidth: 1680,
      imageHeight: 1344,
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
        linkText: "See how a chemicals manufacturer did it",
        linkHref: "/case-studies/manufacturing-inventory-valuation",
      },
      related: ["uc-close", "uc-risk"],
      image: "/images/solutions/uc-data.webp",
      imageAlt:
        "Three source systems with different field names feeding one clean ledger",
      imageWidth: 1680,
      imageHeight: 1344,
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
      related: ["uc-data", "uc-audit"],
      image: "/images/solutions/uc-risk.webp",
      imageAlt:
        "Market activity chart with a live alert on a sudden spike, shared by finance and risk",
      imageWidth: 1680,
      imageHeight: 1344,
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
        image: "/images/solutions/product-close-v2.webp",
        imageAlt: "Close screen in Plainflow, sample data",
      },
      {
        id: "trace",
        title: "Trace to source",
        description: "Follow any figure back to the invoice behind it.",
        image: "/images/solutions/product-trace-v2.webp",
        imageAlt: "Trace to source screen in Plainflow, sample data",
      },
      {
        id: "board-pack",
        title: "Board packet",
        description: "Statements and commentary, ready as PDF or PowerPoint.",
        image: "/images/solutions/product-board-v2.webp",
        imageAlt: "Board packet screen in Plainflow, sample data",
      },
      {
        id: "cash",
        title: "Cash",
        description: "Thirteen weeks ahead, across every currency.",
        image: "/images/solutions/product-cash-v2.webp",
        imageAlt: "Cash screen in Plainflow, sample data",
      },
      {
        id: "ask",
        title: "Ask Plainflow",
        description: "Ask in plain words. Every answer cites its ledger lines.",
        image: "/images/solutions/product-ask-v2.webp",
        imageAlt: "Ask Plainflow screen in Plainflow, sample data",
      },
    ],
  },
  pillars: {
    eyebrow: "The process",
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
        lead: `Turn that understanding into ${keepTogether("AI-powered")} workflows.`,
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
    items: pickFaq(["systems", "agents", "missing"]),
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
    secondaryCta: { label: "Explore the CFO guides", href: "/cfo-guides" },
  },
};
