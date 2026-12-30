import { siteConfig } from "@/config/site";
import { founderPageHref } from "@/data/founder";
import type {
  AdvisoryBandContent,
  ClosingCtaContent,
  FounderVideoContent,
  HeroDashboardContent,
  HeroFlowItem,
  HeroProofContent,
  HomeFaqContent,
  HomeIntroContent,
  HomeQuoteContent,
  HomeResultsContent,
  HowItWorksContent,
  WhyPlainflowContent,
} from "@/types";

/**
 * Homepage copy, kept apart from the components so it can later come from a CMS
 * without touching any markup.
 */
export const heroContent = {
  eyebrow: "AI for multi-entity finance teams",
  title: {
    lead: "Your business moved on.",
    highlight: "Your finance software didn’t.",
  },
  description:
    "Multiple entities. Multiple ERPs. Endless spreadsheets. Your team is still chasing numbers, matching intercompany balances and stitching reports together by hand. Plainflow takes on these messy parts, using the systems you already have.",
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

/** Security strip under the hero: four short claims. */
export const heroProof: HeroProofContent = {
  claims: [
    { icon: "shield-check", text: "SOC 2 Type II compliant" },
    { icon: "cloud", text: "Runs in your cloud" },
    { icon: "lock", text: "Read-only by default" },
    { icon: "trace", text: "Every figure traced to source" },
  ],
};

/** What Plainflow does, straight under the hero. */
export const homeIntroContent: HomeIntroContent = {
  eyebrow: "What we do",
  title: "We run the work between your ERPs and your board report.",
  description:
    "Plainflow builds AI agents that consolidate, reconcile and report across every ERP, entity and spreadsheet in your group. We learn the exceptions nobody wrote down, then AI agents do the matching and an accountant reviews the figures. Every number traces to its source transaction, and your data stays in your own cloud.",
};

/**
 * How it works section. The consolidated total is the sum of the entity balances, and the
 * report's gross profit, expenses and net profit are worked out from `financials`,
 * so the numbers always add up when one of them changes.
 */
export const howItWorksContent: HowItWorksContent = {
  eyebrow: "How it works",
  title: { lead: "Three steps. None of them is", highlight: "“replace your ERP.”", end: "" },
  subtitle:
    "Before anything is built, an accountant on our team writes down how your finance team really works, exceptions and workarounds included. Then the three steps below run on the systems you already have.",
  steps: [
    {
      number: "01",
      title: "Connect",
      description:
        "We read from your ERPs, spreadsheets and bank files where they sit. Nothing to migrate. No connector? Its own export is enough to start.",
      caption: "Many sources in. One traced view out.",
    },
    {
      number: "02",
      title: "Consolidate",
      description:
        "Charts of accounts are mapped to one group structure. Intercompany is eliminated, currencies are translated, and timing differences are carried, not buried. We propose the mapping; your team approves it.",
      caption: "Accounts are mapped once. FX and eliminations run automatically.",
    },
    {
      number: "03",
      title: "Report",
      description:
        "Statements, disclosures and management packets come from the same traced data. Click any group number to drill down to the entity transaction.",
      caption: "One clean set of numbers for management and the board.",
    },
  ],
  assurance:
    "Each automation runs alongside your current process until every control passes. Nothing goes live without passing every check.",
  panelBadge: "Sample data",
  controls: { play: "Play animation", pause: "Pause animation", stageLabel: "Animated example: {step}" },
  connect: {
    // Shorter labels than the hero chips, so they fit the animated panel
    sources: ["ERPs", "Spreadsheets", "Legacy systems", "Multiple entities"],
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

/** "Why Plainflow" section: heading, intro and four reasons. */
export const whyPlainflowContent: WhyPlainflowContent = {
  eyebrow: "Why Plainflow",
  title: {
    lead: "Built for groups that have outgrown",
    highlight: "one system",
    end: ".",
  },
  description:
    "For finance teams in PE-backed groups, companies integrating an acquisition, and the advisory firms that serve them. We bring different ERPs, charts of accounts, currencies and accounting standards into one set of statements, and you don’t have to replace anything.",
  cards: [
    {
      title: "Made for many entities",
      description:
        "27 ERPs in production, including SAP, NetSuite, Dynamics and Tally. Disparate charts of accounts go in; one consolidated set of statements comes out.",
    },
    {
      title: "Built from reusable parts",
      description:
        "Fifteen modules are running for clients today, from payables and reconciliation to close, consolidation and reporting. Take the ones you need. The same components are reused across clients, not rebuilt each time.",
    },
    {
      title: "An accountant owns every number",
      description:
        "An accountant, not a coder, sits on the team and defends each figure to your controllers, in their language.",
    },
    {
      title: "Your cloud, your data",
      description:
        "The agents run inside your environment and are read-only by default. Anything written back goes through an approval gate and leaves an audit trail. SOC 2 Type II compliant.",
    },
  ],
};

/** Banner for advisory firms, under the homepage questions. */
export const advisoryBandContent: AdvisoryBandContent = {
  title: "Are you an advisory firm?",
  description:
    "You recommend how finance should run. We build the automation that makes it run that way, inside your client’s own systems.",
  ctaLabel: "Talk partnership",
};

/**
 * Content for the founder video section on the homepage.
 */
export const founderVideoContent: FounderVideoContent = {
  eyebrow: "From the founder",
  title: {
    lead: "Ask the person who",
    highlight: "built it",
    end: ".",
  },
  description:
    "Naveen Agnihotri, Founder and CEO of Plainflow, talks about AI, finance teams and the real work of the close. Short talks, in plain words.",
  video: {
    src: "/videos/founder-message.mp4",
    poster: "/images/founder-video-poster.jpg",
    posterAlt: "Not just your SOP: how your finance actually works, a talk by Naveen Agnihotri",
    ariaLabel: "Play the talk by Naveen Agnihotri",
  },
  founder: {
    name: "Naveen Agnihotri",
    role: "Founder & CEO, Plainflow",
    avatar: "/images/naveen-agnihotri.jpg",
    profileHref: founderPageHref,
    watchAction: "Watch the talk",
  },
};

/**
 * Three customer results, after How it works. The figures come from the published
 * case studies (src/data/caseStudies.ts), so change them there as well.
 */
export const homeResultsContent: HomeResultsContent = {
  eyebrow: "Customer results",
  title: "What changed for finance teams like yours.",
  readLabel: "Read the story",
  allLink: { label: "All case studies", href: "/case-studies" },
  items: [
    {
      sector: "Medical technology group",
      value: "70%",
      label: "faster financial reporting",
      description: "Consolidation automated across 35 companies in 10 countries, without replacing existing systems.",
      href: "/case-studies/medtech-multi-entity-consolidation",
    },
    {
      sector: "Real estate fund manager",
      value: "95%",
      label: "less Excel work",
      description: "Quarterly investor reports prepared automatically, with every figure traceable to its source.",
      href: "/case-studies/real-estate-fund-reporting",
    },
    {
      sector: "Specialty chemicals manufacturer",
      value: "75%",
      label: "faster inventory valuation",
      description: "Valuation and management reporting automated on top of the ERP the team already uses.",
      href: "/case-studies/manufacturing-inventory-valuation",
    },
  ],
};

/** One customer quote, taken from the media services case study. */
export const homeQuoteContent: HomeQuoteContent = {
  quote:
    "The real value Plainflow has brought is the consistency and visibility to finance processes across our global offices, from country to country and client to client.",
  role: "Chief Financial Officer",
  sector: "Media services company",
  link: { label: "Read the media services story", href: "/case-studies/media-services-client-profitability" },
};

/**
 * FAQ section on the homepage. Only the five questions that come up first; the full
 * list lives on /faq (src/data/faq.ts).
 */
export const homeFaqContent: HomeFaqContent = {
  eyebrow: "FAQ",
  title: "Questions we hear in the first meeting.",
  subtitle: "Short answers here. Longer ones on a call.",
  moreLink: { label: "See all questions", href: "/faq" },
  items: [
    {
      id: "what",
      number: "01",
      question: "What does Plainflow do?",
      answer:
        "Plainflow builds AI agents that consolidate, reconcile and report across the ERPs, spreadsheets and entities of a multi-entity group. They run inside your cloud and handle the exceptions your written procedure never mentions. An accountant on our team owns every figure.",
    },
    {
      id: "diff",
      number: "02",
      question: "How is Plainflow different from other finance automation tools?",
      answer:
        "Most tools automate the written procedure. Finance also runs on the exceptions nobody wrote down, so we capture those first and then automate them. And close-management tools manage the close; we do the accounting inside it: the workings, the statements, the disclosures. If you already use one, the two can sit side by side.",
    },
    {
      id: "erp",
      number: "03",
      question: "Do we have to replace our ERP?",
      answer:
        "No. We work with the ERPs you have. There are pre-built connectors for SAP, NetSuite, Dynamics, Tally and others, and where there is no connector your ERP’s own export is enough to start.",
    },
    {
      id: "data",
      number: "04",
      question: "Where does our data live?",
      answer:
        "In your environment. The agents run inside your cloud and are read-only by default. Anything written back goes through an approval gate, with a full audit trail.",
    },
    {
      id: "time",
      number: "05",
      question: "How long until we see results?",
      answer:
        "It depends on how many entities and systems you run. We map that with you on the first call.",
    },
  ],
};

/**
 * Closing call-to-action section on the homepage.
 */
export const closingCtaContent: ClosingCtaContent = {
  eyebrow: "Get started",
  title: {
    lead: "Bring us your hardest",
    badge: "close",
    end: ".",
  },
  description:
    "Thirty minutes. Tell us how your group closes today, and we’ll show you where the agents would take over and where your people stay in charge.",
  primaryCta: {
    label: "Book a demo",
    href: siteConfig.bookDemoHref,
  },
};




