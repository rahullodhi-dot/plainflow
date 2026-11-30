import { siteConfig } from "@/config/site";
import type { FaqPageContent } from "@/types";

/** Questions and answers shown on the full FAQ page. */
export const faqPageContent: FaqPageContent = {
  metadata: {
    title: "Frequently Asked Questions",
    description:
      "Answers to common questions about Plainflow, data security, getting started, customer results, and finance resources.",
  },
  hero: {
    eyebrow: "Frequently asked questions",
    title: {
      lead: "Questions,",
      highlight: "answered plainly.",
    },
    description:
      "What finance leaders ask us before a first call: product, data and security, getting started and results.",
    searchLabel: "Search questions",
    searchPlaceholder: "Search questions, e.g. ERP, SOC 2, data",
    questionCountLabel: "{count} questions · {topics} topics",
    matchCountLabel: "{count} {label}",
    matchSingular: "match",
    matchPlural: "matches",
  },
  topicsLabel: "Topics",
  emptyState:
    "No question matches that yet. Ask us directly: book a 30-minute call and we’ll answer it.",
  supportCard: {
    title: "Still have a question?",
    description: "Ask Naveen directly on a 30-minute call.",
    buttonLabel: "Book a demo",
    buttonHref: siteConfig.bookDemoHref,
  },
  categories: [
    {
      id: "product",
      number: "01",
      label: "Product",
      title: "What Plainflow is.",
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
          question: "How is Plainflow different from other finance automation tools?",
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
          id: "who",
          number: "04",
          question: "What kind of companies is Plainflow built for?",
          answer:
            "Multi-entity companies: groups running several legal entities, currencies or countries. One of our customers runs a single close across 36 entities in 8 countries.",
        },
        {
          id: "agents",
          number: "05",
          question: "What does “AI agents” mean at Plainflow?",
          answer:
            "Once Plainflow understands how your finance processes really run, it turns that understanding into tailored automations and AI agents. They run in your environment, on your data, and every output is traced to its source.",
        },
      ],
    },
    {
      id: "security",
      number: "02",
      label: "Data & security",
      title: "Your data. Your environment.",
      items: [
        {
          id: "data",
          number: "06",
          question: "Where does our data live?",
          answer:
            "In your own environment. Plainflow’s automations run on your data, inside your infrastructure, with full auditability and control. Your data. Your environment. Yours to keep.",
        },
        {
          id: "soc2",
          number: "07",
          question: "Is Plainflow SOC 2 compliant?",
          answer:
            "Yes. Plainflow is SOC 2 compliant. Ask on your call and we’ll walk your security team through the details.",
        },
        {
          id: "halluc",
          number: "08",
          question: "Does the AI make up numbers?",
          answer:
            "No. Every figure is computed from the source transaction and traced back to it. If a number can’t be traced, it isn’t published.",
        },
        {
          id: "own",
          number: "09",
          question: "Who owns the automations and the data?",
          answer:
            "You do. The automations are built around your processes and run on your data. The model is a rental car; your data and your process are the asset.",
        },
        {
          id: "audit",
          number: "10",
          question: "Can our auditors follow the numbers?",
          answer:
            "Yes. Every figure traces back to its source transaction, and each process is documented so anyone can follow it, including an auditor or a new hire.",
        },
      ],
    },
    {
      id: "start",
      number: "03",
      label: "Getting started",
      title: "From first call to first close.",
      items: [
        {
          id: "engagement",
          number: "11",
          question: "How does an engagement start?",
          answer:
            "With a conversation about how your finance team really works: your entities, systems, exceptions and workarounds. Book a 30-minute call with Naveen to begin.",
        },
        {
          id: "time",
          number: "12",
          question: "How long until we see results?",
          answer:
            "Customers have moved their close from weeks to days. How fast you get there depends on how many entities and systems you run; we map that with you on the first call.",
        },
        {
          id: "systems",
          number: "13",
          question: "Which systems can Plainflow connect to?",
          answer:
            "ERP systems, spreadsheets and legacy systems, across multiple entities. If you rely on a specific system, ask on your call and we’ll confirm how it connects.",
        },
      ],
    },
    {
      id: "results",
      number: "04",
      label: "Results & customers",
      title: "Receipts, not claims.",
      items: [
        {
          id: "results",
          number: "14",
          question: "What results have customers seen?",
          answer:
            "A medical device company runs one close across 36 entities in 8 countries, in days instead of weeks. A student lending platform brought consistency to messy data ingestion. An international payments company catches fraud with real-time alerts.",
        },
        {
          id: "industries",
          number: "15",
          question: "Which industries does Plainflow work with?",
          answer:
            "Our published stories come from healthcare, fintech lending and international payments. The common thread isn’t the industry; it’s multi-entity complexity.",
        },
        {
          id: "ref",
          number: "16",
          question: "Can we speak to a Plainflow customer?",
          answer:
            "Ask on your demo call. Where we can, we’ll connect you with a customer whose structure is close to yours.",
        },
      ],
    },
    {
      id: "guides",
      number: "05",
      label: "Guides & resources",
      title: "Free reading for finance leaders.",
      items: [
        {
          id: "free",
          number: "17",
          question: "Are the CFO Guides free?",
          answer: "Yes. Every CFO Guide is free to read.",
        },
        {
          id: "writer",
          number: "18",
          question: "Who writes the guides and blog?",
          answer:
            "Plainflow’s finance team, drawing on what we see working alongside multi-entity finance teams.",
        },
        {
          id: "share",
          number: "19",
          question: "Can I share a guide with my team?",
          answer: "Yes. Download the PDF and pass it on.",
        },
      ],
    },
  ],
};
