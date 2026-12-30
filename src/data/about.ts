import { siteConfig } from "@/config/site";
import { founderPageHref } from "@/data/founder";
import type { AboutPageContent } from "@/types";

export const aboutContent: AboutPageContent = {
  metadata: {
    title: "About Us — Untangling Financial Complexity | Plainflow",
    description:
      "Plainflow brings your ERPs, spreadsheets, and multi-entity financials into one trusted, audited real-time view in days without replacing existing software.",
  },
  hero: {
    eyebrow: "About Plainflow",
    title: {
      lead: "Untangling financial complexity,",
      highlight: "one close at a time.",
    },
    description:
      "Enterprise finance teams shouldn't spend two weeks every month copy-pasting numbers between spreadsheets and chasing counterparties. We built Plainflow to bring clarity, speed, and trusted auditability to multi-entity organizations.",
    stats: [
      {
        value: "36+",
        label: "Entities consolidated on average",
      },
      {
        value: "Weeks → days",
        label: "Accelerated time to close",
      },
      {
        value: "100%",
        label: "Auditable data lineage",
      },
    ],
  },
  story: {
    eyebrow: "Why we started",
    title: "The software stopped where the complexity started.",
    paragraphs: [
      "Traditional ERPs were architected decades ago for single entities with single charts of accounts. When a business expands internationally, acquires subsidiaries, or operates across multiple ledgers, ERPs become disconnected silos. Finance teams are left bridging the gaps with fragile spreadsheets, late-night emails, and manual reconciliations.",
      "We started Plainflow to solve this fundamental bottleneck. Instead of forcing companies through multi-year, multi-million dollar 'rip-and-replace' migrations, Plainflow sits as an orchestration layer on top of existing ledgers—harmonizing entities, eliminating intercompany balances, and translating currencies in real time.",
    ],
    founderQuote:
      "We believe financial consolidation shouldn't be an operational bottleneck that halts business velocity. Our mission is to give CFOs and controllers absolute confidence in their numbers in days, not weeks.",
    founder: {
      name: "Naveen Agnihotri",
      role: "Founder & CEO, Plainflow",
      avatar: "/images/naveen-agnihotri.jpg",
      profileHref: founderPageHref,
    },
  },
  name: {
    eyebrow: "Our name",
    titleLines: ["Plain first.", "Then flow."],
    meanings: [
      {
        word: "Plain",
        text: "is understanding how the work really gets done: the exceptions, the workarounds and the judgment calls nobody wrote down.",
      },
      {
        word: "Flow",
        text: "is what happens once that is understood. The agents take the matching, chasing and re-keying, and your people keep the judgment.",
      },
    ],
    image: "/images/plain-first-waves.webp",
  },
  principles: {
    eyebrow: "Our core principles",
    title: "How we think about financial systems.",
    subtitle:
      "Built by finance practitioners and engineers who refuse to accept fragile workflows as the status quo.",
    items: [
      {
        number: "01",
        title: "Preserve existing systems",
        description:
          "We never demand rip-and-replace. Your team can keep using SAP, NetSuite, Oracle, QuickBooks, or Excel. Plainflow unifies them on top without disrupting daily operations.",
      },
      {
        number: "02",
        title: "Auditability over black-box AI",
        description:
          "AI shouldn't be a magic box that produces unverifiable numbers. We make sure that every single metric, variance, and translation traces back directly to the source journal entry.",
      },
      {
        number: "03",
        title: "Task-specific model architecture",
        description:
          "We run private, open-weight models for routine high-volume data matching so financial figures never leave your perimeter, reserving frontier models with human controllers for complex judgment calls.",
      },
      {
        number: "04",
        title: "Enterprise-grade reliability",
        description:
          "Bank-grade encryption, SOC 2 compliance, and deterministic reconciliation controls designed for IPO-ready and publicly traded enterprises.",
      },
    ],
  },
  team: {
    eyebrow: "Leadership & Team",
    title: "Built by practitioners.",
    subtitle:
      "A dedicated group of finance veterans, systems architects, and enterprise engineers.",
    members: [
      {
        name: "Naveen Agnihotri",
        role: "Founder & CEO",
        avatar: "/images/naveen-agnihotri.jpg",
        profileHref: founderPageHref,
        bio: "AI entrepreneur and investor, building technology companies since 2005. PhD from Columbia University, with research at MIT.",
      },
      {
        name: "Plainflow Finance Practice",
        role: "Finance & Accounting Leadership",
        avatar: "",
        initials: "PF",
        bio: "Chartered accountants and controllers with decades of combined experience across Fortune 500 consolidations, IPOs, and cross-border M&A.",
      },
      {
        name: "Plainflow Engineering",
        role: "AI & Distributed Systems",
        avatar: "",
        initials: "PE",
        bio: "Engineers specializing in high-throughput financial data pipelines, private model inference, and deterministic transaction verification.",
      },
    ],
  },
  cta: {
    eyebrow: "Get started",
    title: "See Plainflow on your own entity structure.",
    description:
      "Schedule a 30-minute walkthrough with Naveen to see how Plainflow untangles multi-entity closes in production.",
    buttonLabel: "Book a demo",
    buttonHref: siteConfig.bookDemoHref,
  },
};
