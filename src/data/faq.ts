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
            "Multi-entity companies: groups running several legal entities, currencies or countries. One of our customers runs a single close across 35 companies in 10 countries.",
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
        {
          id: "leave",
          number: "14",
          question: "What if we stop working with you?",
          answer:
            "You keep your data, your logic and your documented process, including the exceptions that used to live in someone’s head. The agents’ rules are written down in your environment, not ours.",
        },
        {
          id: "maintain",
          number: "15",
          question: "Who maintains it when the ERP or the accounting standard changes?",
          answer:
            "We do, under the maintenance contract. Rulebooks, mappings and connectors are updated, run in parallel with the current version, and approved by your team before they go live.",
        },
        {
          id: "advisory",
          number: "16",
          question: "Can we offer Plainflow to our own clients as an advisory firm?",
          answer:
            "Yes. Plainflow works as the delivery partner behind advisory firms: you lead the advice, we build and run the automation, inside the client’s systems. Talk to us about how a first engagement would work.",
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
          number: "17",
          question: "What results have customers seen?",
          answer:
            "A real estate fund manager cut quarterly investor reporting work by 95%. A chemicals manufacturer made inventory valuation 75% faster. A media services company cut client margin reporting from days to about 30 minutes. A medical technology group reduced reporting time by 70% across 48 sets of books, and a SaaS company turned month-end close into a controlled workflow.",
        },
        {
          id: "industries",
          number: "18",
          question: "Which industries does Plainflow work with?",
          answer:
            "Our published stories come from real estate, manufacturing, media services, medical technology and SaaS. The common thread isn’t the industry; it’s complexity: many entities, systems and exceptions.",
        },
        {
          id: "ref",
          number: "19",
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
          number: "20",
          question: "Are the CFO Guides free?",
          answer: "Yes. Every CFO Guide is free to read.",
        },
        {
          id: "writer",
          number: "21",
          question: "Who writes the guides and blog?",
          answer:
            "Plainflow’s finance team, drawing on what we see working alongside multi-entity finance teams.",
        },
        {
          id: "share",
          number: "22",
          question: "Can I share a guide with my team?",
          answer: "Yes. Download the PDF and pass it on.",
        },
      ],
    },
  ],
};
