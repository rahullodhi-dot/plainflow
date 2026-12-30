import type { BlogArticleDetail } from "@/types";

/** Body of /blog/new-cfo-first-100-days. */
export const newCfoDetail: BlogArticleDetail = {
  heroBannerImage: "/images/blog/hero-new-cfo.jpg",
  hero: {
    eyebrow: "Days to close",
    lead: "Median: 6 days.",
    highlight: "Bottom quartile: 10+.",
    bars: [
      { label: "Top quartile", value: "4.8", percent: 48 },
      { label: "Median", value: "~6", percent: 60 },
      { label: "Bottom quartile", value: "10+", percent: 100, highlight: true },
    ],
    source: "Calendar days to close, all companies · APQC benchmark, 2017–18",
  },
  shortAnswer: {
    answer:
      "In the first 100 days, a new CFO should diagnose the month-end close before committing to forecasts or strategy: how many days it takes, where the time goes, and who holds the knowledge. A forecast is only as reliable as the close underneath it. Deloitte’s research suggests about 180 days for a full CFO transition.",
  },
  relatedVideoId: "S1",
  relatedCaseStudy: {
    label: "Medical technology case study: 35 companies, one consolidation",
    href: "/case-studies/medtech-multi-entity-consolidation",
  },
  keyTakeaways: [
    "Diagnose the close before you commit to a forecast.",
    "The median close is about six calendar days.",
    "Intercompany and consolidation are the usual bottleneck.",
    "Diagnose in the first 100 days, fix in the next 80.",
  ],
  ctaTitle: "Find out where the days go in your close.",
  sections: [
    {
      id: "cfo-turnover",
      title: "Why are so many companies hiring new CFOs right now?",
      tocLabel: "Why CFOs are changing",
      blocks: [
        "CFO turnover is at multi-year highs. Russell Reynolds Associates recorded 316 CFO appointments across major public indices in 2025, including 106 in the S&P 500. Turnover among industrial companies reached a seven-year high of 19% in 2025, and 64% of appointments in the first half of 2026 went to first-time CFOs.",
        "Private companies face a similar wave. In Capstone Partners’ 2026 survey of 400 owners of private middle-market companies, 72.7% of CEOs said they have started preparing to exit their business. A sale, recapitalization or family handover usually brings a new finance leader or a new owner looking hard at the current one.",
      ],
    },
    {
      id: "focus-first",
      title: "What should a new CFO focus on first?",
      tocLabel: "What to focus on first",
      blocks: [
        "The month-end close. You can’t forecast reliably from numbers that arrive three weeks late and need a footnote. Deloitte’s Ajit Kambil, who created the firm’s CFO Transition Lab, recommends a 180-day transition plan rather than 90 days. My suggestion for the sequence: diagnose the close in the first 100 days, and fix it in the next 80.",
      ],
    },
    {
      id: "close-benchmarks",
      title: "How long should month-end close take?",
      tocLabel: "Close benchmarks",
      blocks: [
        "About six calendar days at the median, based on APQC’s widely cited benchmark. Mid-market companies often take longer.",
        {
          type: "table",
          caption: "Month-end close benchmarks",
          columns: ["Benchmark", "Days to close", "Source"],
          rows: [
            ["Top quartile, all companies", "4.8 calendar days or less", "APQC (2017–18 benchmark)"],
            ["Median, all companies", "About 6 calendar days", "APQC (2017–18 benchmark)"],
            ["Bottom quartile, all companies", "10+ calendar days", "APQC (2017–18 benchmark)"],
            [
              "Mid-market companies needing 4+ days",
              "91% of companies",
              "Velosio 2026, n=151 (ERP vendor)",
            ],
            [
              "Mid-market companies taking 7–10 days",
              "36% of companies",
              "Velosio 2026, n=151 (ERP vendor)",
            ],
          ],
        },
        "APQC measures calendar days from running the trial balance to completed consolidated statements. Vendor surveys often count business days, so compare like with like.",
      ],
    },
    {
      id: "six-questions",
      title: "What questions should a new CFO ask about the close?",
      tocLabel: "Six questions to ask",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            {
              lead: "How many days does the close actually take?",
              text: "Count calendar days to consolidated statements, not the number in the process doc.",
            },
            {
              lead: "Where does the time go?",
              text: "In multi-entity businesses, the bottleneck is usually intercompany reconciliation and consolidation.",
            },
            {
              lead: "How many ways do entities book the same thing?",
              text: "APQC data shows broad adoption of a standard chart of accounts cuts about two days from the close.",
            },
            {
              lead: "Who holds the knowledge?",
              text: "If one resignation would break the close, that’s your biggest risk.",
            },
            {
              lead: "What lives in spreadsheets outside the ERP?",
              text: "Each one is a control gap and a time sink.",
            },
            {
              lead: "What can the team stop doing?",
              text: "Find three reports you can remove before you add any.",
            },
          ],
        },
      ],
    },
    {
      id: "quick-wins",
      title: "What quick wins can a new CFO deliver?",
      tocLabel: "Quick wins",
      blocks: [
        {
          type: "list",
          items: [
            { text: "Standardize the chart of accounts across entities, even if the ERPs stay different." },
            { text: "Document the consolidation process so it survives a resignation." },
            { text: "Set a target close day and report against it monthly." },
            { text: "Bring in help for the mechanical work so your best people can focus on analysis." },
          ],
        },
        "For a PE-backed company, a faster close also shows the sponsor that finance can absorb acquisitions without adding headcount for each one. For one pre-IPO group with 36 entities, Plainflow took the close from six weeks to six days.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is 90 days enough for a new CFO transition?",
      answer:
        "Deloitte’s CFO Transition Lab works to a 180-day plan, arguing that 90 days is too short to learn what’s working and what isn’t.",
    },
    {
      question: "What’s a good month-end close time?",
      answer:
        "APQC’s median is about six calendar days; top performers close in under five. Ten or more puts you in the bottom quartile.",
    },
    {
      question: "What slows down the close in multi-entity companies?",
      answer:
        "Intercompany reconciliation, inconsistent charts of accounts, and consolidation done in spreadsheets.",
    },
  ],
  sources: [
    {
      source: "Russell Reynolds, Global CFO Turnover Index",
      href: "https://russellreynolds.com/en/insights/reports-surveys/global-cfo-turnover-index",
    },
    {
      source: "Russell Reynolds, Industrial CFO Turnover",
      date: "2025",
      href: "https://www.russellreynolds.com/en/insights/articles/industrial-cfo-turnover-2025-developing-financial-leadership",
    },
    {
      source: "CFO Dive, first-time CFO appointments",
      date: "H1 2026",
      href: "https://cfodive.com/news/cfo-retirements-hit-8-year-h1-high-doors-open-first-timers/827864",
    },
    {
      source: "Capstone Partners, Middle Market Business Owners survey",
      date: "2026",
      href: "https://www.capstonepartners.com/insights/report-middle-market-business-owners-research-survey/",
    },
    { source: "MIT Sloan on CFO transitions", href: "https://mitsloan.mit.edu/node/47529" },
    {
      source: "Deloitte, CFO Transition Lab",
      href: "https://www.deloitte.com/us/en/programs/chief-financial-officer/about/cfo-transition-lab.html",
    },
    {
      source: "CFO.com, APQC Metric of the Month: cycle time for monthly close",
      href: "https://www.cfo.com/news/metric-of-the-month-cycle-time-for-monthly-close/659297/",
    },
    {
      source: "Velosio, ERP study",
      date: "2026",
      href: "https://www.velosio.com/research/the-real-cost-of-delayed-erp-modernization/",
    },
  ],
  tags: ["New CFO", "Month-end close", "Close benchmarks", "Mid-market"],
};
