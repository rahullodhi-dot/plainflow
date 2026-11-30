import { siteConfig } from "@/config/site";
import type {
  ClosingCtaContent,
  FounderVideoContent,
  HeroDashboardContent,
  HeroFlowItem,
  HeroProofContent,
  HomeCaseStudiesContent,
  HomeFaqContent,
  HowItWorksContent,
} from "@/types";

/**
 * Homepage copy, kept apart from the components so it can later come from a CMS
 * without touching any markup.
 */
export const heroContent = {
  eyebrow: {
    // Desktop shows the longer label; "and reporting" is dropped on small screens
    start: "Financial consolidation",
    desktopOnly: "and reporting",
    end: "for multi-entity enterprises",
  },
  title: {
    lead: "Complexity",
    highlight: "untangled.",
  },
  description:
    "Plainflow brings your ERPs, spreadsheets, and entities into one trusted financial view in days, without replacing a single system.",
  secondaryCta: {
    label: "See how it works",
    href: "#how-it-works",
  },
  /** Screen reader description of the laptop diagram, which is otherwise decorative. */
  diagramLabel:
    "Diagram: tangled inputs flow into the Plainflow dashboard and leave as four clean, parallel outputs",
} as const;

/**
 * Messy inputs on the left of the laptop. The same list feeds the
 * "Data sources" panel on the dashboard and the mobile diagram.
 */
export const heroSources: HeroFlowItem[] = [
  { label: "ERP systems", icon: "database" },
  { label: "Spreadsheets", icon: "spreadsheet" },
  { label: "Legacy systems", icon: "server" },
  { label: "Multiple entities", icon: "layers" },
];

/** Clean outcomes on the right of the laptop. */
export const heroOutcomes: HeroFlowItem[] = [
  { label: "Consolidated P&L", icon: "bar-chart" },
  { label: "Board-ready reports", icon: "presentation" },
  { label: "Audit-ready numbers", icon: "shield-check" },
  { label: "Close in days", icon: "calendar-check" },
];

/**
 * Everything shown on the laptop screen. Change a value here and the dashboard,
 * its count-up animation and the mobile diagram all follow.
 */
export const heroDashboard: HeroDashboardContent = {
  title: "Consolidated financials",
  badge: "Sample data",
  sidebar: ["Home", "Consolidation", "Reporting", "Entities", "Data sources", "AI insights"],
  sidebarSourcesItem: "Data sources",
  metrics: [
    { label: "Revenue", value: 24.8, prefix: "$", suffix: "M", decimals: 1 },
    { label: "Expenses", value: 18.6, prefix: "$", suffix: "M", decimals: 1 },
    { label: "Net profit", value: 6.2, prefix: "$", suffix: "M", decimals: 1 },
  ],
  entities: {
    title: "Entity performance",
    total: 36,
    unit: "entities",
  },
  sources: {
    title: "Data sources",
    reconciledLabel: "Reconciled",
    pendingLabel: "Unreconciled",
  },
  status: {
    waiting: "Waiting on {total} sources",
    inProgress: "Reconciling · {done} of {total} sources",
    complete: "Consolidated in 3 days",
  },
};

/** Trust strip under the hero. Numbers count up when the page loads. */
export const heroProof: HeroProofContent = {
  stats: [
    { value: 36, label: "entities," },
    { value: 8, label: "countries," },
  ],
  statsEnding: "one report",
  claims: [
    { icon: "clock", text: "Weeks to days" },
    { icon: "shield-check", code: "SOC2", text: "compliant" },
  ],
};

/**
 * How it works section. The consolidated total is the sum of the entity balances, and the
 * report's gross profit, expenses and net profit are worked out from `financials`,
 * so the numbers always add up when one of them changes.
 */
export const howItWorksContent: HowItWorksContent = {
  eyebrow: "How it works",
  title: { lead: "From tangled to", highlight: "trusted", end: "in three steps." },
  steps: [
    {
      number: "01",
      title: "Connect",
      description:
        "Plainflow connects to your ERPs, spreadsheets and legacy systems in place. Nothing to replace or migrate.",
      caption: "Sources connect where they are. Nothing to replace or migrate.",
    },
    {
      number: "02",
      title: "Consolidate",
      description:
        "Accounts are mapped to one structure, and FX and intercompany eliminations run across every entity.",
      caption: "Accounts are mapped once. FX and eliminations run automatically.",
    },
    {
      number: "03",
      title: "Report",
      description:
        "One clean, audit-ready set of numbers for management and the board, refreshed whenever the data changes.",
      caption: "One clean set of numbers for management and the board.",
    },
  ],
  panelBadge: "Sample data",
  controls: { play: "Play animation", pause: "Pause animation", stageLabel: "Animated example: {step}" },
  connect: {
    // Same sources as the hero, so the two sections never disagree
    sources: heroSources.map((source) => source.label),
    progress: "{done} of {total} sources connected",
    connectedLabel: "Connected",
  },
  consolidate: {
    columns: { entity: "Entity", country: "Country", status: "Status", balance: "Balance" },
    statuses: ["Unmapped", "Mapped", "FX applied", "Reconciled"],
    entities: [
      { name: "US Holdings Inc.", country: "United States", balance: 7.2 },
      { name: "UK Trading Ltd", country: "United Kingdom", balance: 4.9 },
      { name: "DE Industrie GmbH", country: "Germany", balance: 4.1 },
      { name: "IN Services Pvt", country: "India", balance: 3.2 },
      { name: "SG Asia Pte", country: "Singapore", balance: 2.9 },
      { name: "BR Brasil Ltda", country: "Brazil", balance: 2.5 },
    ],
    total: {
      label: "Consolidated group",
      note: "FX and intercompany eliminated",
      closedIn: "Consolidated in 3 days",
    },
  },
  report: {
    title: "Management report",
    period: "Q3 · All entities",
    badge: "Board-ready",
    financials: { revenue: 24.8, costOfSales: 9.4, operatingExpenses: 9.2 },
    labels: {
      revenue: "Revenue",
      costOfSales: "Cost of sales",
      grossProfit: "Gross profit",
      operatingExpenses: "Operating expenses",
      expenses: "Expenses",
      netProfit: "Net profit",
    },
    chart: [0.35, 0.42, 0.5, 0.47, 0.62, 0.7, 0.78, 0.9],
  },
};

/**
 * Content for the founder video section on the homepage.
 */
export const founderVideoContent: FounderVideoContent = {
  eyebrow: "Hear from our founder",
  title: {
    lead: "Clarity starts with a",
    highlight: "conversation.",
  },
  description:
    "Our founder shares how Plainflow helps finance teams simplify complexity and decide with confidence.",
  video: {
    src: "/videos/founder-message.mp4",
    poster: "/images/founder-video-poster.webp",
    posterAlt: "Building financial clarity with AI, a message from Naveen Agnihotri",
    durationLabel: "Watch · 0:35",
    ariaLabel: "Play the founder message video",
  },
  founder: {
    name: "Naveen Agnihotri",
    role: "Founder & CEO, Plainflow",
    avatar: "/images/naveen-agnihotri.webp",
    liveBadge: "Founder message",
    watchAction: "Watch now",
  },
};

/**
 * Case studies preview section on the homepage.
 */
export const homeCaseStudiesContent: HomeCaseStudiesContent = {
  eyebrow: "Case studies",
  title: {
    lead: "Trusted where finance gets",
    highlight: "complex.",
  },
  description:
    "From IPO-ready consolidations to real-time fraud monitoring, see how teams get to clarity in days.",
  featured: {
    id: "medical-device",
    tag: "Healthcare · IPO",
    title: "Medical device company",
    description:
      "Automated consolidation across every entity, cutting reporting time and cost ahead of an IPO.",
    quote: "“Plainflow streamlined management reporting across divisions and countries.”",
    href: "/case-studies",
    image: "/images/case-study-medical.webp",
    imageAlt: "Operating room medical technology",
    stats: [
      { value: "36", label: "entities" },
      { value: "8", label: "countries" },
    ],
    pills: ["Consolidated", "Weeks → days"],
  },
  items: [
    {
      id: "student-lending",
      tag: "Fintech · Lending",
      title: "Student lending platform",
      description:
        "AI agents consolidate data from multiple streams, adding consistency, visibility and alerts.",
      quote: "“Bring clarity to our messy data ingestion systems.”",
      href: "/case-studies",
      image: "/images/case-study-lending.webp",
      imageAlt: "Student using financial technology platform",
      badge: "Consistency",
    },
    {
      id: "international-payments",
      tag: "Payments · Risk",
      title: "International payments company",
      description:
        "Risk and fraud models plus AI agents monitor activity in real time and raise alerts.",
      quote: "“Rapidly curb rampant fraud.”",
      href: "/case-studies",
      image: "/images/case-study-payments.webp",
      imageAlt: "Security operations center risk dashboard",
      badge: "Real-time alerts",
      liveBadge: true,
    },
  ],
};

/**
 * Brand statement banner and FAQ section for the homepage.
 */
export const homeFaqContent: HomeFaqContent = {
  brandBand: {
    eyebrow: "The name, explained",
    title: "Plain is understanding.\nFlow is action.",
    description:
      "First understand how the business really works, including the exceptions, workarounds and judgment calls. Then let the work move. That’s complexity untangled.",
  },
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
      id: "what",
      number: "01",
      question: "What does Plainflow do?",
      answer:
        "Plainflow brings your ERPs, spreadsheets and entities into one trusted financial view, then automates the close and reporting around how your finance team actually works, including the exceptions.",
    },
    {
      id: "diff",
      number: "02",
      question:
        "How is Plainflow different from other finance automation tools?",
      answer:
        "Most tools automate the documented SOP. The SOP is 80% of the work. The job is the messy 20%: the exceptions, workarounds and judgment calls your team carries in their heads. Plainflow captures those first, then automates.",
    },
    {
      id: "erp",
      number: "03",
      question: "Do we have to replace our ERP or existing systems?",
      answer:
        "No. Plainflow connects to the ERPs, spreadsheets and legacy systems you already run and works alongside them. Nothing gets ripped out.",
    },
    {
      id: "data",
      number: "04",
      question: "Where does our data live?",
      answer:
        "In your own environment. Plainflow’s automations run on your data, inside your infrastructure, with full auditability and control. Your data. Your environment. Yours to keep.",
    },
    {
      id: "halluc",
      number: "05",
      question: "Does the AI make up numbers?",
      answer:
        "No. Every figure is computed from the source transaction and traced back to it. If a number can’t be traced, it isn’t published.",
    },
    {
      id: "soc2",
      number: "06",
      question: "Is Plainflow SOC 2 compliant?",
      answer:
        "Yes. Plainflow is SOC 2 compliant. Ask on your call and we’ll walk your security team through the details.",
    },
    {
      id: "time",
      number: "07",
      question: "How long until we see results?",
      answer:
        "Customers have moved their close from weeks to days. How fast you get there depends on how many entities and systems you run; we map that with you on the first call.",
    },
  ],
};

/**
 * Closing call-to-action section on the homepage.
 */
export const closingCtaContent: ClosingCtaContent = {
  eyebrow: "Get started",
  title: {
    lead: "Financial clarity in days,\nnot",
    badge: "weeks.",
  },
  description:
    "See how Plainflow connects to your existing systems. No overhauls, no technical setup.",
  primaryCta: {
    label: "Book a demo",
    href: siteConfig.bookDemoHref,
  },
  secondaryCta: {
    label: "See how it works",
    href: "#how-it-works",
  },
  trustStatement: "SOC 2 compliant · No system changes · Faster decisions",
  pillarsEyebrow: "Why Plainflow",
  pillars: [
    {
      title: "Expertise",
      description:
        "AI specialists with years of cross-industry experience.",
    },
    {
      title: "Innovation",
      description:
        "The latest AI research, built into the product.",
    },
    {
      title: "Scalability",
      description: "Solutions that grow with your business.",
    },
    {
      title: "Security",
      description:
        "SOC 2 compliant, with industry-leading data privacy.",
    },
  ],
};




