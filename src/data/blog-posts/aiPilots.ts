import type { BlogArticleDetail } from "@/types";

/** Body of /blog/why-ai-pilots-fail-in-finance. */
export const aiPilotsDetail: BlogArticleDetail = {
  heroBannerImage: "/images/blog/hero-ai-pilots.jpg",
  hero: {
    eyebrow: "AI in the mid-market",
    lead: "86% integrated AI.",
    highlight: "36% built it in.",
    bars: [
      { label: "Integrated", value: "86%", percent: 86 },
      { label: "Fully built in", value: "36%", percent: 36, highlight: true },
    ],
    source: "Survey of 1,030 middle-market companies · RSM, 2026",
  },
  shortAnswer: {
    answer:
      "Most finance AI pilots stall because they were never tied to a specific metric, the underlying data wasn’t ready, and nobody owned the outcome after the demo. Mid-market companies ($10M–$1B in revenue) can move faster than large enterprises. Start with one measurable process, such as month-end close, and assign an owner for the result.",
  },
  relatedVideoId: "S10",
  relatedCaseStudy: {
    label: "Media services case study: margin reports in about 30 minutes",
    href: "/case-studies/media-services-client-profitability",
  },
  keyTakeaways: [
    "Few finance AI pilots reach production.",
    "They stall on metrics, data and ownership, not on the AI model.",
    "Start with one measurable process, such as month-end close.",
    "Ask for workings you can check, not just answers.",
  ],
  ctaTitle: "See how a finance AI pilot gets to production.",
  sections: [
    {
      id: "pilots-reaching-production",
      title: "How many finance AI pilots actually reach production?",
      tocLabel: "How many reach production",
      blocks: [
        "Few of them. In Deloitte’s Finance Trends 2026 research, 63% of finance leaders said their organization had fully deployed AI, but only 21% of those said it had delivered tangible value, and just 14% had fully integrated AI agents. MIT’s Project NANDA, in a preliminary July 2025 study of more than 300 AI initiatives, found that only 5% of custom enterprise AI tools reached production.",
        "Ambition is high. Deloitte’s Q4 2025 CFO Signals survey of 200 North American CFOs found 87% expect AI to be extremely or very important to finance in 2026, and 54% named integrating AI agents as a top priority.",
      ],
    },
    {
      id: "mid-market",
      title: "Is it different for mid-market companies?",
      tocLabel: "The mid-market picture",
      blocks: [
        "Adoption is just as high, but full integration is rare. The National Center for the Middle Market’s mid-2026 survey of 1,005 executives at companies with $10 million to $1 billion in revenue found that 91% use AI, and 71% of those have put it into regular use in at least one function. RSM’s 2026 survey of 1,030 middle-market companies found 86% have integrated AI, but only 36% have it fully built into core processes. Among manufacturers, the figures were 88% and 32%.",
        "RSM also found that AI strategy is usually owned outside finance, which helps explain why the close is often the last process to benefit.",
      ],
    },
    {
      id: "why-pilots-stall",
      title: "Why do finance AI pilots stall?",
      tocLabel: "Why pilots stall",
      blocks: [
        "Three reasons come up again and again in my conversations with CFOs.",
        {
          type: "list",
          ordered: true,
          items: [
            {
              lead: "No target metric.",
              text: "“Explore AI in finance” isn’t a goal. “Cut the close from 12 days to 6” is one.",
            },
            {
              lead: "Data that isn’t ready.",
              text: "Different charts of accounts across entities and intercompany entries reconciled in spreadsheets. AI exposes these problems; it doesn’t fix them.",
            },
            {
              lead: "No owner after the demo.",
              text: "The vendor sold software and moved on, and the finance team had no spare capacity to run it.",
            },
          ],
        },
        "The MIT researchers reached a similar conclusion: pilots fail on fit with the company’s context and workflows, not on the quality of the AI model.",
      ],
    },
    {
      id: "into-production",
      title: "How do you get a finance AI pilot into production?",
      tocLabel: "Getting into production",
      blocks: [
        "Pick one painful, measurable process, define what done looks like, insist on output you can check, and make someone accountable for the result.",
        {
          type: "table",
          caption: "Four steps to get a finance AI pilot into production",
          columns: ["Step", "What it means in practice"],
          rows: [
            [
              "Start with one process",
              "Month-end close or multi-entity consolidation: repeatable, measurable, and a known pain point",
            ],
            [
              "Define done first",
              "A target close day, a count of manual journal entries, or controller hours on consolidation",
            ],
            [
              "Demand workings, not answers",
              "Every number traces back to a spreadsheet your auditor can review",
            ],
            [
              "Assign an owner",
              "An internal lead or an outside team accountable for the outcome, not just the software",
            ],
          ],
        },
      ],
    },
    {
      id: "timeline",
      title: "How long does it take a mid-market company to move from pilot to production?",
      tocLabel: "How long it takes",
      blocks: [
        "About three months, compared with nine months or more at large enterprises, according to MIT NANDA’s 2025 study. In my experience, the barrier at a 30-year-old manufacturer isn’t bureaucracy. It’s bandwidth.",
        "For one pre-IPO group, Plainflow took the month-end close from six weeks to six days across 36 entities.",
      ],
    },
  ],
  faqs: [
    {
      question: "What percentage of AI projects fail?",
      answer:
        "MIT NANDA’s preliminary 2025 study found only 5% of custom enterprise AI tools reached production. Deloitte’s Finance Trends 2026 found only 21% of finance teams with fully deployed AI saw tangible value.",
    },
    {
      question: "What’s the best first AI use case in finance?",
      answer:
        "A repeatable, measurable process such as month-end close, intercompany reconciliation or multi-entity consolidation.",
    },
    {
      question: "Do I need a new ERP to use AI in finance?",
      answer:
        "No. Most of the value comes from automating the work around the ERP: close, consolidation and reporting.",
    },
  ],
  sources: [
    {
      source: "Deloitte, Q4 2025 CFO Signals",
      href: "https://www.deloitte.com/us/en/insights/topics/business-strategy-growth/4q-2025-cfo-signals-survey/",
    },
    {
      source: "CFO Dive on Deloitte Finance Trends 2026",
      href: "https://www.cfodive.com/news/cfos-face-expanded-mandate-pressures-volatile-2026-deloitte-ai/816558/",
    },
    {
      source: "Virtualization Review on MIT NANDA",
      date: "Aug 2025",
      href: "https://virtualizationreview.com/articles/2025/08/19/mit-report-finds-most-ai-business-investments-fail-reveals-genai-divide.aspx",
    },
    {
      source: "RCP Mag on MIT NANDA",
      date: "Aug 2025",
      href: "https://rcpmag.com/articles/2025/08/25/only-1-in-20-ai-investments-deliver-roi.aspx",
    },
    {
      source: "National Center for the Middle Market, Mid-Year 2026 report",
      href: "https://www.middlemarketcenter.org/Media/Documents/MiddleMarketIndicators/2026-Q2/FullReport/NCMM_MMI_MID-YEAR_2026.pdf",
    },
    {
      source: "RSM, 2026 middle-market AI survey, key findings",
      href: "https://www.rsmus.com/middle-market/digital-transformation-mmbi",
    },
    {
      source: "RSM, Manufacturers using AI",
      date: "2026",
      href: "https://rsmus.com/insights/industries/manufacturing/manufacturers-using-ai-2026.html",
    },
    {
      source: "RSM, AI and financial reporting risk",
      href: "https://rsmus.com/insights/services/audit/ai-financial-reporting-risk.html",
    },
  ],
  tags: ["AI in finance", "AI pilots", "Month-end close", "Mid-market"],
};
