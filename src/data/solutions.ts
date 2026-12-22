import { siteConfig } from "@/config/site";
import type { SolutionsPageContent } from "@/types";

/**
 * Solutions page copy and structure.
 * Sourced directly from Solutions.dc.html in the design prototype.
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
    // One string per paragraph
    description: [
      "Your SOP (Standard Operating Procedure) isn’t how finance really works. It documents the process. It doesn’t document the exceptions, the workarounds, the judgment calls or the vendor quirks that your finance team has learned to navigate over the years.",
      "That’s the other messy 20%. And it’s probably the most valuable knowledge in your finance operation.",
      "Plainflow makes financial operations not only automated but understood, documented and repeatable so you can scale. Pick the problem you’re solving.",
    ],
    primaryCta: {
      label: "Book a demo",
      href: siteConfig.bookDemoHref,
    },
    secondaryCta: {
      label: "See customer stories",
      href: "/case-studies",
    },
    quickSolveHeading: "I need to solve…",
  },
  useCases: [
    {
      id: "uc-close",
      number: "01",
      title: "Consolidation & close",
      shortDesc: "One close across every entity",
      tag: "01 / 06 Consolidation & close",
      heading: "One close across every entity.",
      messyPart: {
        label: "The messy part",
        text: "Every entity closes at its own pace, in its own ledger and currency. Group numbers arrive weeks after month end, and still need checking.",
      },
      handlesTitle: "How Plainflow handles it",
      steps: [
        "Connect every ERP, spreadsheet and entity, without replacing a system.",
        "Map to one chart of accounts and consolidate in a single flow.",
        "Close and report from one trusted view.",
      ],
      outcome: {
        highlight: "Close in days, not weeks.",
        linkText: "Medical device company · 36 entities, 8 countries",
        linkHref: "/case-studies/medical-device",
      },
      image: "/images/solutions/01-consolidation.jpg",
      chip: {
        primary: "36 entities",
        secondary: "Consolidated",
      },
    },
    {
      id: "uc-interco",
      number: "02",
      title: "Intercompany & FX",
      shortDesc: "Intercompany matched, FX translated",
      tag: "02 / 06 Intercompany & FX",
      heading: "Intercompany, matched. Currencies, translated.",
      messyPart: {
        label: "The messy part",
        text: "Your intercompany is booked a month apart, in two currencies, and someone reconciles it by hand before every close.",
      },
      handlesTitle: "How Plainflow handles it",
      steps: [
        "Match intercompany balances across every entity.",
        "Run eliminations and currency translation inside the close.",
        "Flag the real exceptions for a person to judge.",
      ],
      outcome: {
        highlight: "Eliminations and translation, handled in the flow.",
        linkText: "Medical device company · intercompany and FX across 8 countries",
        linkHref: "/case-studies/medical-device",
      },
      image: "/images/solutions/02-intercompany.jpg",
      chip: {
        primary: "Intercompany",
        secondary: "Matched",
      },
    },
    {
      id: "uc-board",
      number: "03",
      title: "Management & board reporting",
      shortDesc: "Board-ready reporting",
      tag: "03 / 06 Management & board reporting",
      heading: "Board-ready, without the scramble.",
      messyPart: {
        label: "The messy part",
        text: "Management packs are rebuilt by hand every month, division by division, from numbers nobody fully trusts.",
      },
      handlesTitle: "How Plainflow handles it",
      steps: [
        "Bring every division and country into one source of truth.",
        "Keep management reporting consistent across the group.",
        "Build the board pack from the same view.",
      ],
      outcome: {
        highlight: "Consistent reporting across every division.",
        linkText: "“Plainflow streamlined management reporting across divisions and countries.”",
        linkHref: "/case-studies/medical-device",
      },
      image: "/images/solutions/03-reporting.jpg",
      chip: {
        primary: "Board pack",
        secondary: "Ready",
      },
    },
    {
      id: "uc-audit",
      number: "04",
      title: "IPO & audit readiness",
      shortDesc: "Every figure traced to source",
      tag: "04 / 06 IPO & audit readiness",
      heading: "Every figure traced to source.",
      messyPart: {
        label: "The messy part",
        text: "An auditor asks where a number came from, and the answer lives in one person’s spreadsheet.",
      },
      handlesTitle: "How Plainflow handles it",
      steps: [
        "Compute every figure from the source transaction.",
        "Document each process so an auditor or a new hire can follow it.",
        "If it can’t be traced, it isn’t published.",
      ],
      outcome: {
        highlight: "Audit-ready numbers, ahead of an IPO.",
        linkText: "Medical device company · preparing for IPO",
        linkHref: "/case-studies/medical-device",
      },
      image: "/images/solutions/04-audit.jpg",
      chip: {
        primary: "Figure traced",
        secondary: "Source transaction",
      },
    },
    {
      id: "uc-data",
      number: "05",
      title: "Data ingestion & consistency",
      shortDesc: "Clean, consistent source data",
      tag: "05 / 06 Data ingestion & consistency",
      heading: "Clarity from messy data.",
      messyPart: {
        label: "The messy part",
        text: "Every source system describes the same transaction a little differently, so finance spends its time reconciling inputs instead of analysing.",
      },
      handlesTitle: "How Plainflow handles it",
      steps: [
        "Connect the systems feeding your finance data.",
        "Map every field to one shared definition.",
        "Feed the ledger clean, consistent data.",
      ],
      outcome: {
        highlight: "The same number means the same thing everywhere.",
        linkText: "Student lending platform",
        linkHref: "/case-studies/student-lending",
      },
      image: "/images/solutions/05-data.jpg",
      chip: {
        primary: "Sources",
        secondary: "Consistent",
      },
    },
    {
      id: "uc-risk",
      number: "06",
      title: "Real-time risk & fraud",
      shortDesc: "Risk caught as it happens",
      tag: "06 / 06 Real-time risk & fraud",
      heading: "Risk, caught as it happens.",
      messyPart: {
        label: "The messy part",
        text: "Fraud spreads faster than periodic reviews can catch it. By the time a pattern shows up in a report, the loss has happened.",
      },
      handlesTitle: "How Plainflow handles it",
      steps: [
        "Monitor activity continuously, across every market.",
        "Surface unusual patterns as real-time alerts.",
        "Give finance and risk the same view, at the same moment.",
      ],
      outcome: {
        highlight: "Real-time alerts, not after-the-fact reviews.",
        linkText: "International payments company",
        linkHref: "/case-studies/international-payments",
      },
      image: "/images/solutions/06-risk.jpg",
      chip: {
        primary: "Alert",
        secondary: "Raised in real time",
      },
    },
  ],
  pillars: {
    eyebrow: "How Plainflow Works",
    title: "How Plainflow Works",
    description: "The same three steps sit under every use case.",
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
    subtitle: "If it can’t be traced, it isn’t published. That goes for our answers too.",
    card: {
      title: "Still have a question?",
      description: "Ask Naveen directly on a 30-minute call.",
      buttonLabel: "Book a demo",
      buttonHref: siteConfig.bookDemoHref,
      allQuestionsLabel: "All questions →",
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
    subtitle: "A 30-minute walkthrough on a structure like yours. Messy parts included.",
    primaryCta: {
      label: "Book a demo",
      href: siteConfig.bookDemoHref,
    },
    secondaryCta: {
      label: "Read the FAQ",
      href: "/faq",
    },
  },
};
