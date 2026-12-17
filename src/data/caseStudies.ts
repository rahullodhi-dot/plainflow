import { siteConfig } from "@/config/site";
import type { CaseStudiesPageContent } from "@/types";

/**
 * Case studies page copy and structure.
 * Sourced directly from CaseStudies.dc.html in the design prototype.
 *
 * Content is kept strictly separate from UI components per AGENTS.md.
 */
export const caseStudiesContent: CaseStudiesPageContent = {
  metadata: {
    title: "Case Studies | Plainflow",
    description:
      "What happens when enterprise finance teams run Plainflow in production: faster closes, automated exceptions, full auditability.",
  },
  hero: {
    eyebrow: "Customer stories",
    title: {
      lead: "Proof,",
      highlight: "not promises.",
    },
    description:
      "How finance teams at global, multi-entity companies use Plainflow to close faster, report with confidence and see risk as it happens.",
    metrics: [
      {
        value: "36",
        label: "Entities",
      },
      {
        value: "8",
        label: "Countries",
      },
      {
        value: "Weeks → days",
        label: "Time to close",
      },
    ],
    stage: {
      command: "Consolidate Q3 across 36 entities",
      systems: [
        { name: "SAP", country: "DE", x0: "25.4375rem", y0: "-14.75rem", x1: "0rem", y1: "-8.4375rem", delay: "0.0s" },
        { name: "NetSuite", country: "US", x0: "32.125rem", y0: "-3.5rem", x1: "7rem", y1: "-7.3125rem", delay: "0.12s" },
        { name: "Excel", country: "UK", x0: "30.25rem", y0: "8.75rem", x1: "12.1875rem", y1: "-4.25rem", delay: "0.24s" },
        { name: "Oracle", country: "SG", x0: "20.1875rem", y0: "18.625rem", x1: "14.0625rem", y1: "0rem", delay: "0.36s" },
        { name: "Xero", country: "AU", x0: "4.75rem", y0: "23.5rem", x1: "12.1875rem", y1: "4.1875rem", delay: "0.05s" },
        { name: "QuickBooks", country: "CA", x0: "-11.9375rem", y0: "22.0625rem", x1: "7rem", y1: "7.3125rem", delay: "0.17s" },
        { name: "Sage", country: "FR", x0: "-25.4375rem", y0: "14.75rem", x1: "0rem", y1: "8.4375rem", delay: "0.29s" },
        { name: "Tally", country: "IN", x0: "-32.125rem", y0: "3.5rem", x1: "-7rem", y1: "7.3125rem", delay: "0.41s" },
        { name: "Dynamics", country: "AE", x0: "-30.25rem", y0: "-8.75rem", x1: "-12.1875rem", y1: "4.25rem", delay: "0.1s" },
        { name: "Excel", country: "JP", x0: "-20.1875rem", y0: "-18.625rem", x1: "-14.0625rem", y1: "0rem", delay: "0.22s" },
        { name: "SAP", country: "BR", x0: "-4.75rem", y0: "-23.5rem", x1: "-12.1875rem", y1: "-4.25rem", delay: "0.34s" },
        { name: "NetSuite", country: "MX", x0: "11.9375rem", y0: "-22.0625rem", x1: "-7.0625rem", y1: "-7.3125rem", delay: "0.46s" },
      ],
      plCard: {
        title: "Consolidated P&L · Q3",
        entitiesLabel: "36 entities",
        rows: [
          { label: "Revenue", value: "$482.6M", percent: 100, delay: "0.0s" },
          { label: "Gross margin", value: "61.4%", percent: 61, delay: "0.1s" },
          { label: "Operating expenses", value: "$171.2M", percent: 36, delay: "0.2s" },
          { label: "EBITDA", value: "$124.9M", percent: 26, delay: "0.3s" },
        ],
        footer: {
          label: "Close completed in",
          value: "4 days",
        },
      },
      chips: [
        "Intercompany eliminated",
        "FX translated",
        "Board pack ready",
      ],
      videoCtaLabel: "Customer videos",
      videoImages: [
        "/images/case-studies/ct-1.webp",
        "/images/case-studies/ct-2.webp",
        "/images/case-studies/ct-3.webp",
        "/images/case-studies/ct-4.webp",
      ],
    },
  },
  impact: {
    eyebrow: "Impact at a glance",
    title: {
      lead: "The result comes first.",
      highlight: "Then the story.",
    },
    subtitle:
      "What changed for finance teams after Plainflow, in the numbers they care about.",
    stats: [
      {
        value: "36",
        label: "entities in one close",
        description: "Across 8 countries, for a medical device company heading to IPO.",
      },
      {
        value: "Days",
        label: "not weeks, to close the books",
        description:
          "Management reporting that arrives in days, consistent across every division.",
        isHighlighted: true,
      },
      {
        value: "Live",
        label: "fraud alerts, not monthly reviews",
        description: "Risk surfaced as it happens for an international payments company.",
      },
    ],
  },
  resultsStrip: {
    eyebrow: "The outcome",
    beforeLabel: "Before:",
  },
  stories: {
    eyebrow: "Customer stories",
    title: "How finance teams got there.",
    linkLabel: "Read their story",
  },
  studies: [
    {
      id: "s1",
      number: "01",
      slug: "medical-device",
      industry: "Healthcare · IPO",
      company: "Medical device company",
      heading: "One close across 36 entities and 8 countries.",
      lead: "A global medical device company needed management reporting that held together across divisions, currencies and countries, without waiting weeks for the numbers.",
      challenge:
        "Reporting was assembled division by division. Every country closed at its own pace, so group numbers arrived late and were hard to trust going into an IPO.",
      whatPlainflowDid:
        "Plainflow brought every entity into one consolidation flow. Management reporting is now consistent across divisions and countries, and the close runs in days instead of weeks.",
      quote: {
        text: "Plainflow streamlined management reporting across divisions and countries.",
        role: "Finance leader, medical device company",
      },
      image: "/images/case-studies/medical-device.webp",
      badge: {
        value: "36",
        label: "entities",
      },
      metrics: [
        { label: "Entities", value: "36" },
        { label: "Countries", value: "8" },
        { label: "Close", value: "Weeks → days" },
      ],
      detail: {
        customerTag: "MD",
        challengeParagraphs: [
          "A global medical device company was preparing for an IPO with 36 legal entities across 8 countries. Every division ran its own ledger, its own calendar and, often, its own spreadsheets.",
          "Management reporting was assembled by hand, division by division. Every country closed at its own pace, so group numbers arrived weeks after month end and needed another round of checks before anyone would sign off on them.",
        ],
        steps: [
          {
            number: "01",
            title: "Connect every entity",
            description:
              "Plainflow connected the ledgers of all 36 entities across 8 countries, without replacing a single system.",
          },
          {
            number: "02",
            title: "Consolidate in one flow",
            description:
              "One chart-of-accounts mapping, currency translation and intercompany eliminations, run in a single consolidation flow.",
          },
          {
            number: "03",
            title: "Report from one source",
            description:
              "Management reporting built from one trusted view, ready for the scrutiny that comes with an IPO.",
          },
        ],
        outcomeStatement:
          "The close now runs in days instead of weeks, and management reporting is consistent across every division and country.",
        before: [
          "Close took weeks after month end",
          "Reporting assembled division by division",
          "Group numbers needed rechecking before sign-off",
        ],
        after: [
          "Close runs in days",
          "One consolidation flow for all 36 entities",
          "Consistent reporting across 8 countries",
        ],
        videoTitle: "How a medical device company runs one close across 36 entities",
        videoPoster: "/images/case-studies/video-medical.webp",
      },
    },
    {
      id: "s2",
      number: "02",
      slug: "student-lending",
      industry: "Fintech · Lending",
      company: "Student lending platform",
      heading: "Clarity from messy data ingestion.",
      lead: "A student lending platform pulled data from many systems, and each one described the same loan a little differently.",
      challenge:
        "Inconsistent feeds meant finance spent its time reconciling inputs instead of analysing the business.",
      whatPlainflowDid:
        "Plainflow put one consistent layer between the source systems and the ledger, so the same loan means the same thing everywhere it is reported.",
      quote: {
        text: "Bring clarity to our messy data ingestion systems.",
        role: "Finance leader, student lending platform",
      },
      image: "/images/case-studies/student-lending.webp",
      badge: {
        value: "Clean",
        label: "data ingestion",
      },
      metrics: [
        { label: "Industry", value: "Fintech" },
        { label: "Focus", value: "Data ingestion" },
        { label: "Outcome", value: "Consistency" },
      ],
      detail: {
        customerTag: "SL",
        challengeParagraphs: [
          "A student lending platform pulled loan data from many source systems. Each one described the same loan a little differently: different fields, different timings, different definitions.",
          "Finance spent its time reconciling inputs instead of analysing the business, and every report started with the same question: which number is right?",
        ],
        steps: [
          {
            number: "01",
            title: "Map every source",
            description:
              "Plainflow connected the systems feeding loan data and mapped every field to one shared model.",
          },
          {
            number: "02",
            title: "One data standard",
            description:
              "A single definition for each loan, applied consistently before anything reaches the ledger.",
          },
          {
            number: "03",
            title: "Report with confidence",
            description:
              "Reports built on clean, consistent data, so the conversation moves from reconciling to deciding.",
          },
        ],
        outcomeStatement:
          "Data ingestion is consistent, so the same loan means the same thing everywhere it is reported.",
        before: [
          "Every source described loans differently",
          "Time spent reconciling inputs",
          "Reports started with “which number is right?”",
        ],
        after: [
          "One consistent data layer",
          "Clean inputs before the ledger",
          "Time spent on analysis, not clean-up",
        ],
        videoTitle: "How a student lending platform brought clarity to data ingestion",
        videoPoster: "/images/case-studies/video-lending.webp",
      },
    },
    {
      id: "s3",
      number: "03",
      slug: "international-payments",
      industry: "Payments · Risk",
      company: "International payments company",
      heading: "Fraud caught as it happens.",
      lead: "An international payments company needed to see risk as it appeared, across every market it operates in.",
      challenge:
        "Fraud was spreading faster than periodic reviews could catch it.",
      whatPlainflowDid:
        "Plainflow watches activity continuously and raises alerts in real time, so finance and risk teams can act immediately.",
      quote: {
        text: "Rapidly curb rampant fraud.",
        role: "Finance leader, international payments company",
      },
      image: "/images/case-studies/international-payments.webp",
      badge: {
        value: "Live",
        label: "fraud alerts",
      },
      metrics: [
        { label: "Industry", value: "Payments" },
        { label: "Focus", value: "Fraud" },
        { label: "Outcome", value: "Real-time alerts" },
      ],
      detail: {
        customerTag: "IP",
        challengeParagraphs: [
          "An international payments company processes activity across many markets, around the clock.",
          "Fraud was spreading faster than periodic reviews could catch it. By the time a pattern showed up in a report, the losses had already happened.",
        ],
        steps: [
          {
            number: "01",
            title: "Watch every stream",
            description:
              "Plainflow monitors transaction activity continuously across every market the company operates in.",
          },
          {
            number: "02",
            title: "Flag anomalies as they appear",
            description:
              "Unusual patterns are detected and surfaced as real-time alerts, not end-of-period findings.",
          },
          {
            number: "03",
            title: "Act immediately",
            description:
              "Finance and risk teams see the same alert at the same moment and can respond straight away.",
          },
        ],
        outcomeStatement:
          "Fraud is caught as it happens, with real-time alerts replacing after-the-fact reviews.",
        before: [
          "Fraud found in periodic reviews",
          "Patterns visible only after losses",
          "Finance and risk working from different views",
        ],
        after: [
          "Real-time alerts",
          "Anomalies flagged as they appear",
          "One shared view for finance and risk",
        ],
        videoTitle: "How an international payments company curbs fraud in real time",
        videoPoster: "/images/case-studies/video-payments.webp",
      },
    },
  ],
  voices: {
    eyebrow: "Customer voices",
    title: "Hear it from the people who run the close.",
    subtitle:
      "Finance leaders on what changed when consolidation stopped being a monthly fire drill.",
    featured: {
      id: "v-feat",
      title: "A word from our customers",
      speaker: "Finance leader",
      role: "Medical device company",
      tag: "Featured",
      poster: "/images/case-studies/featured-video.webp",
      videoSrc: "/videos/founder-message.mp4",
    },
    videos: [
      {
        id: "v1",
        title: "How a medical device company runs one close across 36 entities",
        speaker: "Finance leader",
        role: "Medical device company",
        tag: "MD",
        poster: "/images/case-studies/video-medical.webp",
      },
      {
        id: "v2",
        title: "How a student lending platform brought clarity to data ingestion",
        speaker: "Finance leader",
        role: "Student lending platform",
        tag: "SL",
        poster: "/images/case-studies/video-lending.webp",
      },
      {
        id: "v3",
        title: "How an international payments company curbs fraud in real time",
        speaker: "Finance leader",
        role: "International payments company",
        tag: "IP",
        poster: "/images/case-studies/video-payments.webp",
      },
    ],
  },
  testimonials: {
    eyebrow: "In their words",
    title: "What finance leaders say.",
    quotes: [
      {
        quote: "Plainflow streamlined management reporting across divisions and countries.",
        speaker: "Finance leader",
        role: "Medical device company",
        tag: "MD",
      },
      {
        quote: "Bring clarity to our messy data ingestion systems.",
        speaker: "Finance leader",
        role: "Student lending platform",
        tag: "SL",
      },
      {
        quote: "Rapidly curb rampant fraud.",
        speaker: "Finance leader",
        role: "International payments company",
        tag: "IP",
      },
    ],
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
      buttonHref: siteConfig.bookDemoHref,
      allQuestionsLabel: "All questions →",
      allQuestionsHref: "/faq",
    },
    items: [
      {
        id: "results",
        number: "01",
        question: "What results have customers seen?",
        answer:
          "A medical device company runs one close across 36 entities in 8 countries, in days instead of weeks. A student lending platform brought consistency to messy data ingestion. An international payments company catches fraud with real-time alerts.",
      },
      {
        id: "time",
        number: "02",
        question: "How long until we see results?",
        answer:
          "Customers have moved their close from weeks to days. How fast you get there depends on how many entities and systems you run; we map that with you on the first call.",
      },
      {
        id: "industries",
        number: "03",
        question: "Which industries does Plainflow work with?",
        answer:
          "Our published stories come from healthcare, fintech lending and international payments. The common thread isn’t the industry; it’s multi-entity complexity.",
      },
      {
        id: "ref",
        number: "04",
        question: "Can we speak to a Plainflow customer?",
        answer:
          "Ask on your demo call. Where we can, we’ll connect you with a customer whose structure is close to yours.",
      },
      {
        id: "diff",
        number: "05",
        question: "How is Plainflow different from other finance automation tools?",
        answer:
          "Most tools automate the documented SOP. The SOP is 80% of the work. The job is the messy 20%: the exceptions, workarounds and judgment calls your team carries in their heads. Plainflow captures those first, then automates.",
      },
    ],
  },
  cta: {
    eyebrow: "Your story is next",
    title: "See it run on your own entities.",
    subtitle:
      "Book a 30-minute walkthrough and we will show you what your close could look like.",
    primaryCta: {
      label: "Book a demo",
      href: siteConfig.bookDemoHref,
    },
    secondaryCta: {
      label: "Browse CFO Guides",
      href: "/cfo-guides",
    },
  },
};
