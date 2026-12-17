import { siteConfig } from "@/config/site";
import type {
  ClosingCtaContent,
  FounderAboutContent,
  FounderVideoContent,
  HeroDashboardContent,
  HeroFlowItem,
  HeroProofContent,
  HomeCaseStudiesContent,
  HomeFaqContent,
  HowItWorksContent,
  NameBandContent,
  WhyPlainflowContent,
} from "@/types";

/**
 * Homepage copy, kept apart from the components so it can later come from a CMS
 * without touching any markup.
 */
export const heroContent = {
  eyebrow: "AI for multi-entity finance teams",
  title: {
    lead: "One close across every entity, ERP and",
    highlight: "spreadsheet.",
  },
  description:
    "Plainflow builds AI agents that consolidate, reconcile and report across the ERPs, entities and spreadsheets in your group. They run inside your own cloud, and every figure traces back to the source transaction.",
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

/** Trust strip under the hero: four short claims, then who Plainflow is for. */
export const heroProof: HeroProofContent = {
  claims: [
    { icon: "shield-check", text: "SOC 2 Type II compliant" },
    { icon: "cloud", text: "Runs in your cloud" },
    { icon: "lock", text: "Read-only by default" },
    { icon: "trace", text: "Every figure traced to source" },
  ],
  audience:
    "For finance teams in PE-backed groups, businesses integrating an acquisition, and the advisory firms that serve them.",
};

/**
 * How it works section. The consolidated total is the sum of the entity balances, and the
 * report's gross profit, expenses and net profit are worked out from `financials`,
 * so the numbers always add up when one of them changes.
 */
export const howItWorksContent: HowItWorksContent = {
  eyebrow: "How it works",
  title: { lead: "Three steps. None of them is", highlight: "“replace your ERP.”", end: "" },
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
        "Charts of accounts map to one group structure. Intercompany is eliminated, currencies translated. We propose the mapping; your team approves it.",
      caption: "Accounts are mapped once. FX and eliminations run automatically.",
    },
    {
      number: "03",
      title: "Report",
      description:
        "Statements, disclosures and management packs come from the same traced data. Click any group number to drill down to the entity transaction.",
      caption: "One clean set of numbers for management and the board.",
    },
  ],
  assurance:
    "Each automation runs alongside your current process until every control passes. Nothing goes live on faith.",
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

/** "Why Plainflow" section: four reasons, then a band for advisory firms. */
export const whyPlainflowContent: WhyPlainflowContent = {
  eyebrow: "Why Plainflow",
  title: {
    lead: "Built for groups with too many moving parts for",
    highlight: "one tool",
    end: ".",
  },
  description:
    "Different ERPs, charts of accounts, currencies and accounting standards. We bring them into one set of statements, and we don’t ask you to replace anything first.",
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
  partner: {
    title: "Advisory firms: we build what you recommend.",
    description:
      "You advise on how finance should run. Plainflow builds the automation that makes it run that way every month, inside the client’s own systems, documented and auditable.",
    ctaLabel: "Talk partnership",
  },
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
    poster: "/images/founder-video-poster.webp",
    posterAlt: "Not just your SOP: how your finance actually works, a talk by Naveen Agnihotri",
    title: "Not just your SOP: how your finance actually works",
    durationLabel: "Watch · 0:35",
    ariaLabel: "Play the talk by Naveen Agnihotri",
  },
  founder: {
    name: "Naveen Agnihotri",
    role: "Founder & CEO, Plainflow",
    avatar: "/images/naveen-agnihotri.webp",
    watchAction: "Watch the talk",
    bookLabel: "Book 30 minutes with Naveen",
  },
};

/** "Plain first. Then flow." band that explains the name. */
export const nameBandContent: NameBandContent = {
  eyebrow: "Why Plainflow",
  titleLines: ["Plain first.", "Then flow."],
  description:
    "Plain is understanding how the work really gets done: the exceptions, the workarounds and the judgement calls nobody wrote down. Flow is what happens once that is understood. The agents take the matching, chasing and re-keying, and your people keep the judgement.",
};

/** About the founder section, after the founder video. */
export const founderAboutContent: FounderAboutContent = {
  eyebrow: "About the founder",
  name: { lead: "Dr. Naveen", highlight: "Agnihotri" },
  role: "Founder and CEO, Plainflow",
  bio: [
    "Dr. Naveen Agnihotri is the Founder and CEO of Plainflow, which applies artificial intelligence to enterprise operations, including finance workflows and the undocumented exceptions that standard tools miss. Its AI agents run inside clients’ own systems to automate reconciliations, consolidations and reporting, with every figure traceable to source. An AI entrepreneur and investor, he has been building technology companies since 2005, with experience spanning financial services, healthcare, security and blockchain.",
    "He holds a PhD from Columbia University, where he worked with Nobel laureate Eric Kandel on how the brain stores memories. He continued his research at MIT, developing algorithms inspired by the way the brain processes information. This background in neuroscience informed his subsequent work in artificial intelligence and its commercial applications.",
    "Before Plainflow, Naveen co-founded Cumberland Labs with the global trading firm DRW, focusing on technology incubation. He previously served as Venture Partner and Head of AI at CerraCap Ventures, supporting investment and technology development across its portfolio.",
    "Earlier, he co-founded LenddoEFL, developing alternative-data credit scoring for financial institutions. His entrepreneurial career began with Milabra, where he built image and video analysis technology for applications including child safety, facial recognition and content moderation.",
    "Across these roles, his work has connected AI research, product development and investment with the practical needs of businesses.",
  ],
  readMoreLabel: "Read more",
  readLessLabel: "Read less",
  photo: {
    src: "/images/naveen-agnihotri.webp",
    alt: "Dr. Naveen Agnihotri, Founder and CEO of Plainflow",
    width: 1488,
    height: 1882,
  },
  credentials: ["MIT", "Columbia"],
  ctaLabel: "Book 30 minutes with Naveen",
};

/**
 * Case studies preview section on the homepage.
 */
export const homeCaseStudiesContent: HomeCaseStudiesContent = {
  eyebrow: "Case studies",
  title: {
    firstLine: "What changed for groups",
    secondLine: "like",
    highlight: "yours",
    end: ".",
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
  eyebrow: "FAQ",
  title: "Questions we hear in the first meeting.",
  subtitle: "Short answers here. Longer ones on a call.",
  card: {
    title: "Bring your messiest process",
    description: "Come to a 30-minute call with Naveen.",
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
        "Plainflow builds AI agents that consolidate, reconcile and report across the ERPs, spreadsheets and entities of a multi-entity group. They run inside your cloud and handle the exceptions your written procedure never mentions. An accountant on our team owns every figure.",
    },
    {
      id: "who",
      number: "02",
      question: "Who is Plainflow for?",
      answer:
        "Finance teams in groups with many entities: PE-backed companies, businesses integrating an acquisition, and advisory firms that want to deliver automation as part of their work.",
    },
    {
      id: "diff",
      number: "03",
      question: "How is Plainflow different from other finance automation tools?",
      answer:
        "Most tools automate the written procedure. Finance also runs on the exceptions nobody wrote down, so we capture those first and then automate them. And close-management tools manage the close; we do the accounting inside it: the workings, the statements, the disclosures. If you already use one, the two can sit side by side.",
    },
    {
      id: "erp",
      number: "04",
      question: "Do we have to replace our ERP?",
      answer:
        "No. We work with the ERPs you have. There are pre-built connectors for SAP, NetSuite, Dynamics, Tally and others, and where there is no connector your ERP’s own export is enough to start.",
    },
    {
      id: "data",
      number: "05",
      question: "Where does our data live?",
      answer:
        "In your environment. The agents run inside your cloud and are read-only by default. Anything written back goes through an approval gate, with a full audit trail.",
    },
    {
      id: "halluc",
      number: "06",
      question: "Does the AI make up numbers?",
      answer:
        "No. No number is generated. Every figure is computed from source transactions and traces back to them. If it can’t be traced, it isn’t published.",
    },
    {
      id: "soc2",
      number: "07",
      question: "Is Plainflow SOC 2 compliant?",
      answer:
        "Yes. Plainflow is SOC 2 Type II compliant. The agents run in your cloud, are read-only by default, and every write-back is approved and logged.",
    },
    {
      id: "time",
      number: "08",
      question: "How long until we see results?",
      answer:
        "It depends on how many entities and systems you run. We map that with you on the first call.",
    },
    {
      id: "leave",
      number: "09",
      question: "What if we stop working with you?",
      answer:
        "You keep your data, your logic and your documented process, including the exceptions that used to live in someone’s head. The agents’ rules are written down in your environment, not ours.",
    },
    {
      id: "maintain",
      number: "10",
      question: "Who maintains it when the ERP or the accounting standard changes?",
      answer:
        "We do, under the maintenance contract. Rulebooks, mappings and connectors are updated, run in parallel with the current version, and approved by your team before they go live.",
    },
    {
      id: "advisory",
      number: "11",
      question: "Can we offer Plainflow to our own clients as an advisory firm?",
      answer:
        "Yes. Plainflow works as the delivery partner behind advisory firms: you lead the advice, we build and run the automation, inside the client’s systems. Talk to us about how a first engagement would work.",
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
  secondaryCta: {
    label: "Write to info@plainflow.ai",
    href: "mailto:info@plainflow.ai",
  },
};




