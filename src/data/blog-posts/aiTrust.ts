import type { BlogArticleDetail } from "@/types";

/** Body of /blog/can-ai-be-trusted-with-financial-numbers. */
export const aiTrustDetail: BlogArticleDetail = {
  heroBannerImage: "/images/blog/hero-ai-trust.jpg",
  hero: {
    eyebrow: "Human oversight of AI",
    lead: "55% want oversight.",
    highlight: "14% want autonomy.",
    bars: [
      { label: "Need oversight", value: "55%", percent: 55 },
      { label: "Full autonomy", value: "14%", percent: 14, highlight: true },
    ],
    source: "Survey of 1,434 finance leaders on AI agents · Deloitte, reported Sep 2026",
  },
  shortAnswer: {
    answer:
      "AI can be trusted with financial numbers only when it builds traceable workings, not when it produces final answers. In a safe design, numbers come from source data and standard calculations, the AI handles structuring and matching, and a person reviews and signs off before anything is reported. Ask any vendor to show you an actual workpaper.",
  },
  relatedCaseStudy: {
    label: "Real estate case study: investor reports, traceable to source",
    href: "/case-studies/real-estate-fund-reporting",
  },
  keyTakeaways: [
    "AI can make up numbers if you let it produce answers.",
    "Safe designs build workings you can trace to source.",
    "A person reviews and signs off before reporting.",
    "Ask vendors for an actual workpaper, not a dashboard.",
  ],
  ctaTitle: "Ask us to show you an actual workpaper.",
  sections: [
    {
      id: "made-up-numbers",
      title: "Can AI make up financial numbers?",
      tocLabel: "Can AI make up numbers",
      blocks: [
        "Yes. Large language models can produce confident output that is wrong. In 2025, Deloitte Australia agreed to partially refund the Australian government for a roughly A$440,000 report that contained fabricated citations, references to research that didn’t exist, and a made-up quote from a federal court judgment. The firm later disclosed that a generative AI model had been used in preparing it.",
        "The current process isn’t error-free either. In Vena’s October 2026 survey of more than 600 U.S. finance and accounting professionals (Vena sells finance software), 78% said their team had to restate or correct numbers in the past year after the close was marked complete. The bar for AI isn’t perfection. It’s being easier to check than the process it replaces.",
      ],
    },
    {
      id: "human-oversight",
      title: "Do CFOs want human oversight of AI?",
      tocLabel: "Human oversight",
      blocks: [
        "Most do. In a Deloitte survey of 1,434 finance leaders, reported in September 2026, 55% said they need some level of human oversight before deploying AI agents in finance, and only 14% wanted fully autonomous agents making critical decisions. RSM’s 2026 survey of 1,030 middle-market companies found 86% have already integrated AI into operations, and RSM warns that finance leaders will face new questions about who reviewed AI-influenced outputs.",
      ],
    },
    {
      id: "answers-or-workings",
      title: "What’s the difference between AI that gives answers and AI that builds workings?",
      tocLabel: "Answers or workings",
      blocks: [
        "Answer-style AI hands you a number you can’t trace. Workings-style AI hands you the reconciliation and calculations behind the number, which you can review like any accountant’s workpaper.",
        {
          type: "table",
          caption: "AI that gives answers compared with AI that builds workings",
          columns: ["", "AI that gives answers", "AI that builds workings"],
          rows: [
            [
              "What you get",
              "A final number",
              "Reconciliations, eliminations and mappings behind the number",
            ],
            [
              "Where numbers come from",
              "The model’s output",
              "Your source data and standard calculations",
            ],
            ["Can you trace it?", "No", "Yes, back to source transactions"],
            ["What the auditor sees", "A result", "A workpaper they can tick and test"],
            ["When it’s unsure", "It may guess", "It flags an exception for a person"],
            ["Human role", "Spot-check after the fact", "Review and sign off before reporting"],
          ],
        },
        "Plainflow uses the second design. Its AI never produces a raw financial figure; it produces auditable workings that the team reviews before anything reaches the client.",
      ],
    },
    {
      id: "vendor-questions",
      title: "What should you ask an AI vendor before using it in finance?",
      tocLabel: "Five vendor questions",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            {
              lead: "Can I trace every number back to a source transaction?",
              text: "If not, walk away.",
            },
            {
              lead: "Does the AI calculate figures, or organize the work so standard calculations can run?",
              text: "The second is far safer.",
            },
            { text: "Where does a person review the output, and who is that person?" },
            {
              lead: "What does my auditor see?",
              text: "Ask for an actual workpaper, not a dashboard.",
            },
            {
              lead: "What happens when the AI is unsure?",
              text: "A good system flags exceptions; a bad one guesses.",
            },
          ],
        },
      ],
    },
    {
      id: "in-practice",
      title: "What does auditable AI look like in practice?",
      tocLabel: "In practice",
      blocks: [
        // The client stays unnamed until it approves being named
        "One group preparing for an IPO needed to consolidate 36 entities. Using AI-built workings reviewed by people, its month-end close went from six weeks to six days, with every step traceable for public-market investors.",
        {
          type: "image",
          src: "/images/solutions/product-trace-v2.webp",
          alt: "Tracing a reported figure back to its invoice in Plainflow, with sample data.",
          width: 1300,
          height: 838,
          caption: "Tracing a reported figure back to its invoice in Plainflow, with sample data.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is it safe to use ChatGPT for accounting?",
      answer:
        "General chat tools are fine for drafting and explanations, but not for producing reported figures. Use systems that trace every number to source data and include human review.",
    },
    {
      question: "What is an AI hallucination in finance?",
      answer:
        "Output that looks plausible but isn’t supported by the data, such as a figure, citation or quote that doesn’t exist.",
    },
    {
      question: "Will auditors accept AI-prepared work?",
      answer:
        "Auditors need evidence they can test. Workings that trace to source transactions, with a documented reviewer, give them that; a number from a chatbot doesn’t.",
    },
  ],
  sources: [
    {
      source: "The Register on the Deloitte Australia report",
      date: "Oct 2025",
      href: "https://www.theregister.com/2025/10/06/deloitte_ai_report_australia/",
    },
    {
      source: "Fortune on the Deloitte Australia refund",
      date: "Oct 2025",
      href: "https://fortune.com/2025/10/07/deloitte-ai-australia-government-report-hallucinations-technology-290000-refund/",
    },
    {
      source: "Vena, Month-end close benchmarks survey",
      date: "Oct 2026",
      href: "https://www.venasolutions.com/blog/month-end-close-benchmarks-survey",
    },
    {
      source: "Constellation Research on Deloitte’s finance leader survey",
      date: "Sep 2026",
      href: "https://www.constellationr.com/index%2ephp/insights/news/cfos-taking-more-ai-oversight-says-deloitte",
    },
    {
      source: "RSM, 2026 middle-market AI survey, key findings",
      href: "https://www.rsmus.com/middle-market/digital-transformation-mmbi",
    },
    {
      source: "RSM, AI and financial reporting risk",
      href: "https://rsmus.com/insights/services/audit/ai-financial-reporting-risk.html",
    },
  ],
  tags: ["AI in finance", "Auditability", "AI controls", "Vendor selection"],
};
