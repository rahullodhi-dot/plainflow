import type { FaqItem, FaqPageContent } from "@/types";

/**
 * Questions and answers shown on the full FAQ page. This is the master copy: other pages
 * pick their questions from here with `pickFaq`, so an answer never differs between pages.
 */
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
            "No. We work with the ERPs you have. There are pre-built connectors for SAP, NetSuite, Microsoft Dynamics, Tally and others, and where there is no connector your ERP’s own export is enough to start.",
        },
        {
          id: "who",
          number: "04",
          question: "Who is Plainflow for?",
          answer:
            "Finance teams in groups with many entities: PE-backed companies, businesses integrating an acquisition, and advisory firms that want to deliver automation as part of their work.",
        },
        {
          id: "agents",
          number: "05",
          question: "What does “AI agents” mean at Plainflow?",
          answer:
            "Once Plainflow understands how your finance processes really run, it turns that understanding into tailored automations and AI agents. They run in your environment, on your data, and every output is traced to its source.",
        },
        {
          id: "cadence",
          number: "06",
          question: "Is it for the monthly close, or year-end only?",
          answer:
            "Both: every monthly close, and the statutory year-end.",
        },
        {
          id: "missing",
          number: "07",
          question: "What if the process we need isn’t covered yet?",
          answer:
            "Tell us the process. Our team captures it, builds it, runs it in parallel with your current process and documents it. Most of what we run today started that way.",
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
          number: "08",
          question: "Where does our data live?",
          answer:
            "In your environment. The agents run inside your cloud and are read-only by default. Anything written back goes through an approval gate, with a full audit trail.",
        },
        {
          id: "soc2",
          number: "09",
          question: "Is Plainflow SOC 2 compliant?",
          answer:
            "Yes. Plainflow is SOC 2 Type II compliant. The agents run in your cloud, are read-only by default, and every write-back is approved and logged.",
        },
        {
          id: "halluc",
          number: "10",
          question: "Does the AI make up numbers?",
          answer:
            "No. No number is generated. Every figure is computed from source transactions and traces back to them. If it can’t be traced, it isn’t published.",
        },
        {
          id: "own",
          number: "11",
          question: "Who owns the automations and the data?",
          answer:
            "You do. The automations are built around your processes and run on your data. The model is a rental car; your data and your process are the asset.",
        },
        {
          id: "owner",
          number: "12",
          question: "Who owns the number?",
          answer:
            "An accountant on our team, not a coder. They defend every figure to your controllers, in their language.",
        },
        {
          id: "audit",
          number: "13",
          question: "Can our auditors follow the numbers?",
          answer:
            "Yes. Every figure traces back to its source transaction, and each process is documented so anyone can follow it, including an auditor or a new hire.",
        },
        {
          id: "documented",
          number: "14",
          question: "What does “documented” mean?",
          answer:
            "A written operating procedure for each entity, made for your CFO and controller. It covers every automation’s flow, controls and exceptions.",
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
          number: "15",
          question: "How does an engagement start?",
          answer:
            "With a conversation about how your finance team really works: your entities, systems, exceptions and workarounds. Book a 30-minute call with Naveen to begin.",
        },
        {
          id: "time",
          number: "16",
          question: "How long until we see results?",
          answer:
            "About five to eight weeks in our published customer stories. The exact time depends on how many entities and systems you run, and we map that with you on the first call.",
        },
        {
          id: "systems",
          number: "17",
          question: "Which ERPs and accounting systems does Plainflow work with?",
          answer:
            "ERPs and accounting systems such as SAP, NetSuite, Microsoft Dynamics, Tally, Exact and Xero, plus spreadsheets, bank files and legacy systems. If you rely on a specific system, ask on your call and we’ll confirm how it connects.",
        },
        {
          id: "leave",
          number: "18",
          question: "What if we stop working with you?",
          answer:
            "You keep your data, your logic and your documented process, including the exceptions that used to live in someone’s head. The agents’ rules are written down in your environment, not ours.",
        },
        {
          id: "maintain",
          number: "19",
          question: "Who maintains it when the ERP or the accounting standard changes?",
          answer:
            "We do, under the maintenance contract. Rulebooks, mappings and connectors are updated, run in parallel with the current version, and approved by your team before they go live.",
        },
        {
          id: "advisory",
          number: "20",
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
          number: "21",
          question: "What results have customers seen?",
          answer:
            "A real estate fund manager cut quarterly investor reporting work by 95%. A chemicals manufacturer made inventory valuation 75% faster. A media services company cut client margin reporting from days to about 30 minutes. A medical technology group reduced reporting time by 70% across 48 sets of books, and a SaaS company turned month-end close into a controlled workflow.",
        },
        {
          id: "industries",
          number: "22",
          question: "Which industries does Plainflow work with?",
          answer:
            "Our published stories come from real estate, manufacturing, media services, medical technology and SaaS. The common thread isn’t the industry; it’s complexity: many entities, systems and exceptions.",
        },
        {
          id: "ref",
          number: "23",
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
          number: "24",
          question: "Are the CFO Guides free?",
          answer: "Yes. Every CFO Guide is free to read.",
        },
        {
          id: "writer",
          number: "25",
          question: "Who writes the guides and blog?",
          answer:
            "Plainflow’s finance team, drawing on what we see working alongside multi-entity finance teams.",
        },
        {
          id: "share",
          number: "26",
          question: "Can I share a guide with my team?",
          answer: "Yes. Download the PDF and pass it on.",
        },
      ],
    },
  ],
};

/** Questions from the master list for another page, in the given order and numbered from 01. */
export function pickFaq(ids: string[]): FaqItem[] {
  const allItems = faqPageContent.categories.flatMap((category) => category.items);

  return ids.map((id, index) => {
    const item = allItems.find((candidate) => candidate.id === id);
    if (!item) throw new Error(`No FAQ with the id "${id}" in src/data/faq.ts`);
    return { ...item, number: String(index + 1).padStart(2, "0") };
  });
}
