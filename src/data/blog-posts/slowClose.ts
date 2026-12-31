import type { BlogArticleDetail } from "@/types";

/** Body of /blog/cost-of-slow-month-end-close. */
export const slowCloseDetail: BlogArticleDetail = {
  heroBannerImage: "/images/blog/hero-slow-close.jpg",
  hero: {
    eyebrow: "Month-end close",
    lead: "Six weeks.",
    highlight: "Now six days.",
    bars: [
      { label: "Before", value: "6 weeks", percent: 100 },
      { label: "After", value: "6 days", percent: 14.3, highlight: true },
    ],
    source: "Month-end close at one pre-IPO group, 36 entities · Plainflow",
  },
  shortAnswer: {
    answer:
      "A slow close rarely shows up as a line item. It shows up as decisions made on stale numbers, acquisitions that take quarters to integrate, controllers doing data entry, and slower sale processes. Mid-market finance teams are often underinvested because a finance upgrade has a less visible return than a new production line. The talent shortage and AI expectations are changing that math.",
  },
  relatedVideoId: "S8",
  relatedCaseStudy: {
    label: "SaaS case study: month-end close, under control",
    href: "/case-studies/saas-month-end-close",
  },
  keyTakeaways: [
    "The cost of a slow close is real but rarely a line item.",
    "Finance is underinvested because its return is harder to see.",
    "Knowledge often sits with one or two people.",
    "You usually don’t need a new ERP to fix it.",
  ],
  ctaTitle: "See what a faster close would look like for your group.",
  sections: [
    {
      id: "underinvestment",
      title: "Why do mid-market companies underinvest in finance?",
      tocLabel: "Why finance is underinvested",
      blocks: [
        "Because the return is harder to see. A new production line ships more units; a finance upgrade “just” closes the books faster, and the books were getting closed anyway. So finance makes do with one more spreadsheet, one more mapping tab, one more workaround. Over time, those small fixes become a system nobody designed and nobody can change.",
      ],
    },
    {
      id: "actual-cost",
      title: "What does a slow close actually cost?",
      tocLabel: "What it actually costs",
      blocks: [
        {
          type: "table",
          caption: "What a slow close costs the business",
          columns: ["Symptom", "What it costs the business"],
          rows: [
            ["Close runs to day 12 or later", "Management decides based on last month’s guesses"],
            [
              "Acquisitions take quarters to fold in",
              "Deal value arrives late; the integration team stays tied up",
            ],
            [
              "Controller doing data entry",
              "Analysis doesn’t get done; burnout and turnover risk rise",
            ],
            ["Audit season takes over the team", "Planning and reporting stall for weeks each year"],
            [
              "Numbers need explaining in a sale process",
              "Slower diligence and weaker negotiating position",
            ],
            ["Numbers corrected after the close", "Lost trust from lenders, owners and the board"],
          ],
        },
        "That last row is common. In Vena’s October 2026 survey of more than 600 U.S. finance and accounting professionals (Vena sells finance software), 78% said their team had to restate or correct numbers in the past year after the close was marked complete.",
      ],
    },
    {
      id: "what-changed",
      title: "Why can’t mid-market companies keep making do?",
      tocLabel: "What has changed",
      blocks: [
        "Three things have changed.",
        {
          type: "list",
          ordered: true,
          items: [
            {
              lead: "The people who held it together are leaving.",
              text: "More than 300,000 U.S. accountants and auditors left their jobs between 2019 and 2021, about a 17% decline, according to Labor Department data reported by the Wall Street Journal. In a mid-market company, the “system” often lives in one or two people’s heads.",
            },
            {
              lead: "The CFO’s job got bigger, but the team didn’t.",
              text: "Deloitte’s Finance Trends 2026 research found 57% of finance leaders now play a leading role in enterprise strategy. In Evanta’s survey of CFO priorities for 2026, 61% of CFOs named competing priorities as their biggest challenge.",
            },
            {
              lead: "AI expectations are arriving on a weak foundation.",
              text: "Gartner found only 36% of CFOs feel confident driving enterprise AI impact. In the mid-market, RSM’s 2026 survey of 1,030 companies found AI strategy is usually owned outside finance. In Velosio’s 2026 survey of 151 mid-market companies, 58% said disconnected systems were a significant obstacle to AI, and 91% needed four or more days to close.",
            },
          ],
        },
      ],
    },
    {
      id: "new-erp",
      title: "Do you need a new ERP to fix a slow close?",
      tocLabel: "Do you need a new ERP",
      blocks: [
        "Usually not. Most of the value comes from fixing the work around the ERP: close, intercompany, consolidation and reporting. That avoids a seven-figure transformation program. For one pre-IPO group, Plainflow took the month-end close from six weeks to six days across 36 entities, on the systems already in place.",
        {
          type: "image",
          src: "/images/solutions/product-close-v2.webp",
          alt: "The close view in Plainflow, with sample data.",
          width: 1300,
          height: 838,
          caption: "The close view in Plainflow, with sample data.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What are the signs a finance team is under-resourced?",
      answer:
        "A close past day ten, one person who understands the consolidation, numbers corrected after the close, and no time for analysis.",
    },
    {
      question: "Is finance automation worth it for a $50M company?",
      answer:
        "If you run multiple entities or are planning an acquisition or sale, a faster, cleaner close usually pays back through better decisions, faster integration and smoother diligence.",
    },
    {
      question: "How does the accountant shortage affect mid-market companies?",
      answer:
        "Smaller finance teams have less redundancy, so a single resignation can break the close.",
    },
  ],
  sources: [
    {
      source: "Vena, Month-end close benchmarks survey",
      date: "Oct 2026",
      href: "https://www.venasolutions.com/blog/month-end-close-benchmarks-survey",
    },
    {
      source: "Fortune on the accountant shortage, citing the Wall Street Journal",
      date: "Sep 2023",
      href: "https://fortune.com/2023/09/07/accountant-shortage-cpas-150-hour-college-credit-requirement/",
    },
    {
      source: "CFO Dive on Deloitte Finance Trends 2026",
      href: "https://www.cfodive.com/news/cfos-face-expanded-mandate-pressures-volatile-2026-deloitte-ai/816558/",
    },
    {
      source: "Evanta, Top 3 priorities for CFOs in 2026",
      href: "https://www.evanta.com/resources/cfo/survey-report/top-3-priorities-for-cfos-in-2026",
    },
    {
      source: "Gartner, Top priorities for CFOs in 2026",
      date: "Aug 2025",
      href: "https://www.gartner.com/en/newsroom/press-releases/2025-08-12-gartner-survey-shows-top-priorities-for-cfos-in-2026-include-cost-optimization",
    },
    {
      source: "CPA Practice Advisor on CFO confidence in AI",
      date: "Dec 2025",
      href: "https://www.cpapracticeadvisor.com/2025/12/15/only-36-of-cfos-are-confident-about-driving-ai-impact/174983/",
    },
    {
      source: "RSM, AI and financial reporting risk",
      href: "https://rsmus.com/insights/services/audit/ai-financial-reporting-risk.html",
    },
    {
      source: "Velosio, ERP study",
      date: "2026",
      href: "https://www.velosio.com/research/the-real-cost-of-delayed-erp-modernization/",
    },
  ],
  tags: ["Month-end close", "Finance investment", "Accountant shortage", "Mid-market"],
};
