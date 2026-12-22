import { founderPageHref } from "@/data/founder";
import type { BlogAuthor, BlogPageContent } from "@/types";

import { aiPilotsDetail } from "./blog-posts/aiPilots";
import { aiTrustDetail } from "./blog-posts/aiTrust";
import { newCfoDetail } from "./blog-posts/newCfo";
import { openVsClosedAiDetail } from "./blog-posts/openVsClosedAi";
import { slowCloseDetail } from "./blog-posts/slowClose";

export const blogAuthors: Record<string, BlogAuthor> = {
  naveen: {
    name: "Naveen Agnihotri",
    role: "Founder & CEO",
    avatar: "/images/naveen-agnihotri.webp",
    profileHref: founderPageHref,
    bio: "Naveen Agnihotri is the founder of Plainflow. He holds a PhD from Columbia University, continued his research at MIT, and works with CFOs and controllers at manufacturing, distribution and construction companies on faster, auditable closes.",
  },
  team: {
    name: "Plainflow Finance Team",
    role: "Finance practice",
    avatar: "",
    initials: "PF",
  },
  product: {
    name: "Plainflow Product Team",
    role: "Product",
    avatar: "",
    initials: "PF",
  },
};

export const blogContent: BlogPageContent = {
  metadata: {
    title: "Blog — Insights for the Modern CFO | Plainflow",
    description:
      "Practical writing on the close, consolidation, reporting and AI in finance, from the team building Plainflow and the finance leaders we work with.",
  },
  hero: {
    eyebrow: "The Plainflow blog",
    title: {
      lead: "Insights for the Modern",
      highlight: "CFO.",
    },
    description:
      "Practical writing on the close, consolidation, reporting and AI in finance, from the team building Plainflow and the finance leaders we work with.",
    badge: "New articles every week",
    mostReadTitle: "Start here",
  },
  // The big banner on /blog. It is the first article in the reading order the content team set.
  // Its chart comes from the article's own hero (detail.hero), so it always matches the article page.
  featured: {
    slug: "new-cfo-first-100-days",
    badge: "Featured",
    category: "Close",
    date: "15 Dec 2026",
    isoDate: "2026-12-15",
    readTime: "3 min read",
    title: "What should a new CFO do in the first 100 days?",
    description:
      "A first-100-days plan for new CFOs at mid-market companies: diagnose the month-end close first, with benchmarks and a six-question checklist.",
    image: "/images/blog/new-cfo-100-days.jpg",
    author: blogAuthors.naveen,
    detail: newCfoDetail,
  },
  categories: [
    "All",
    "Close",
    "Consolidation",
    "Reporting",
    "AI in finance",
    "Product updates",
  ],
  // Articles without a `detail` are not written yet. They stay hidden until one is added.
  // The published ones follow the reading order the content team set, after the featured
  // article above (see publishedArticles in src/lib/blog.ts).
  articles: [
    {
      slug: "cost-of-slow-month-end-close",
      title: "What does a slow month-end close cost a mid-market company?",
      description:
        "Why mid-market companies underinvest in finance, what a slow close really costs, and how to fix it without replacing your ERP.",
      category: "Close",
      date: "15 Dec 2026",
      isoDate: "2026-12-15",
      readTime: "3 min read",
      image: "/images/blog/slow-month-end-close.jpg",
      author: blogAuthors.naveen,
      detail: slowCloseDetail,
    },
    {
      slug: "why-ai-pilots-fail-in-finance",
      title: "Why do AI pilots fail in finance, and how do you get one into production?",
      description:
        "Most finance AI pilots stall before production. Here’s why, what the 2026 data shows for mid-market companies, and four steps to get a pilot live.",
      category: "AI in finance",
      date: "15 Dec 2026",
      isoDate: "2026-12-15",
      readTime: "3 min read",
      image: "/images/blog/ai-pilots-fail.jpg",
      author: blogAuthors.naveen,
      detail: aiPilotsDetail,
    },
    {
      slug: "can-ai-be-trusted-with-financial-numbers",
      title: "Can AI be trusted with financial numbers?",
      description:
        "AI can make up numbers, but only if you let it produce answers. How auditable AI works in finance, and five questions to ask any vendor.",
      category: "AI in finance",
      date: "15 Dec 2026",
      isoDate: "2026-12-15",
      readTime: "3 min read",
      image: "/images/blog/trust-ai-numbers.jpg",
      author: blogAuthors.naveen,
      detail: aiTrustDetail,
    },
    {
      slug: "open-vs-closed-ai",
      title:
        "The AI bill came in at 2.5x plan. Here’s the question CFOs should have asked first.",
      description:
        "Open models now do most of the work on some platforms, yet most enterprise AI dollars still go to closed APIs by default. For a CFO, the question that matters is where the data goes and who controls the meter.",
      category: "AI in finance",
      date: "14 Nov 2026",
      isoDate: "2026-11-14",
      readTime: "7 min read",
      image: "/images/blog/ai-in-finance.webp",
      author: blogAuthors.naveen,
      detail: openVsClosedAiDetail,
    },
    {
      slug: "close-12-days-to-4",
      title: "Why your close takes 12 days, and how to get it to 4",
      description:
        "Most of a long close is waiting. Here is where the days go, and the four changes that win most of them back.",
      category: "Close",
      date: "04 Nov 2026",
      isoDate: "2026-11-04",
      readTime: "8 min read",
      image: "/images/blog/close-12-to-4.webp",
      artType: "Grid",
      tone: "dark",
      author: blogAuthors.naveen,
    },
    {
      slug: "intercompany-mismatches-root-causes",
      title: "Intercompany mismatches: the five root causes we see most",
      description:
        "Timing, FX, mapping, manual journals and missing counterparties, with a fix for each one.",
      category: "Consolidation",
      date: "29 Oct 2026",
      isoDate: "2026-10-29",
      readTime: "7 min read",
      image: "/images/blog/intercompany-mismatches.webp",
      artType: "Grid",
      tone: "dark",
      author: blogAuthors.team,
    },
    {
      slug: "board-monthly-pack",
      title: "What a board actually reads in a monthly pack",
      description:
        "Most packs run to 40 pages. Directors read about six. Here is how to make those six count.",
      category: "Reporting",
      date: "22 Oct 2026",
      isoDate: "2026-10-22",
      readTime: "6 min read",
      image: "/images/blog/board-monthly-pack.webp",
      artType: "Bars",
      tone: "light",
      author: blogAuthors.naveen,
    },
    {
      slug: "ai-in-finance-today",
      title: "Where AI helps finance teams today, and where it doesn’t yet",
      description:
        "Matching, variance commentary and anomaly checks, and the controls each one needs.",
      category: "AI in finance",
      date: "15 Oct 2026",
      isoDate: "2026-10-15",
      readTime: "10 min read",
      image: "/images/blog/ai-in-finance.webp",
      artType: "Spark",
      tone: "dark",
      author: blogAuthors.naveen,
    },
    {
      slug: "consolidating-30-entities",
      title: "Consolidating 30+ entities without replacing your ERPs",
      description:
        "Keep the systems each subsidiary already runs, and bring the numbers together on top.",
      category: "Consolidation",
      date: "08 Oct 2026",
      isoDate: "2026-10-08",
      readTime: "9 min read",
      image: "/images/blog/consolidating-30-entities.webp",
      artType: "Fx",
      tone: "light",
      author: blogAuthors.team,
    },
    {
      slug: "close-checklists-people-follow",
      title: "Close checklists people actually follow",
      description:
        "Owners, cut-off times and evidence in one place, so the checklist stops being a formality.",
      category: "Close",
      date: "01 Oct 2026",
      isoDate: "2026-10-01",
      readTime: "5 min read",
      image: "/images/blog/close-checklists.webp",
      artType: "Check",
      tone: "light",
      author: blogAuthors.team,
    },
    {
      slug: "mapping-new-entities",
      title: "Product update: a faster way to map new entities",
      description:
        "Bring a new subsidiary’s chart of accounts in with suggested mappings you review and approve.",
      category: "Product updates",
      date: "24 Sep 2026",
      isoDate: "2026-09-24",
      readTime: "4 min read",
      image: "/images/blog/mapping-new-entities.webp",
      artType: "Flow",
      tone: "dark",
      author: blogAuthors.product,
    },
    {
      slug: "spreadsheets-to-single-source-truth",
      title: "From spreadsheets to one source of truth: a 90-day plan",
      description:
        "What to move first, what to leave alone, and how to keep the close running while you switch.",
      category: "Reporting",
      date: "17 Sep 2026",
      isoDate: "2026-09-17",
      readTime: "8 min read",
      image: "/images/blog/spreadsheets-90-days.webp",
      artType: "Ring",
      tone: "light",
      author: blogAuthors.team,
    },
    {
      slug: "audit-trails-auditors-thank-you",
      title: "Audit trails your auditors will thank you for",
      description:
        "Every number traced back to its source entry, with who changed what, and when.",
      category: "Close",
      date: "10 Sep 2026",
      isoDate: "2026-09-10",
      readTime: "6 min read",
      image: "/images/blog/audit-trails.webp",
      artType: "Grid",
      tone: "light",
      author: blogAuthors.team,
    },
  ],
  videoCardLabel: "Watch the video",
  aboutCompany: {
    title: "About Plainflow",
    text: "Plainflow runs month-end close, multi-entity consolidation and management reporting as a managed service for private mid-market companies with $10 million to $250 million in revenue. It works on top of the ERP a company already has. Plainflow’s AI produces auditable, spreadsheet-style workings that its team reviews; it does not generate raw financial figures.",
  },
  guideBand: {
    eyebrow: "From CFO Guides",
    title: "Want the long version?",
    description:
      "Our field guide on designing the new AI finance stack goes deeper: 13 pages, free to download.",
    pagesCount: 13,
    coverImage: "/images/cfo-guides/ai-finance-stack.webp",
    primaryCta: {
      label: "Get the free guide",
      href: "/cfo-guides",
    },
    secondaryCta: {
      label: "Browse CFO Guides",
      href: "/cfo-guides",
    },
  },
  newsletter: {
    eyebrow: "The CFO brief",
    title: "The best of the blog, monthly.",
    description:
      "One email a month with our most useful articles on the close, consolidation and reporting. No noise.",
    privacyNote: "Unsubscribe any time. We never share your email.",
    buttonLabel: "Subscribe",
    successMessage: "You're subscribed. Look out for the next brief.",
  },
};


