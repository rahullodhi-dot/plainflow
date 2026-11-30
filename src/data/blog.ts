import type { BlogArticleDetail, BlogAuthor, BlogPageContent } from "@/types";

export const blogAuthors: Record<string, BlogAuthor> = {
  naveen: {
    name: "Naveen Agnihotri",
    role: "Founder & CEO",
    avatar: "/images/blog/author-naveen.webp",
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

export const openVsClosedAiDetail: BlogArticleDetail = {
  shortAnswer: {
    question: "Should finance teams use open or closed AI models?",
    answer:
      "Both, chosen task by task. Run open-weight models privately for routine, high-volume work like reconciliations and consolidations, so financial data stays in-house at a fixed cost. Use frontier closed models, with a person reviewing, for complex judgment calls. Decide on where the data goes and who controls the cost, not on benchmark scores.",
  },
  keyTakeaways: [
    "AI spend ran about 2.5x over plan this year.",
    "Open models now do most of the work on some platforms.",
    "Enterprise dollars still default to closed APIs.",
    "Choose by task, and keep outputs checkable.",
  ],
  leadParagraphs: [
    "On November 3, Menlo Ventures published its annual survey of roughly 400 enterprise AI buyers, and one finding belongs on every CFO’s wall. The average company planned to grow its AI spend about 1.9x this year. It actually grew it 4.7x: roughly two and a half times plan. Most of the overshoot came from agents, software that runs on the meter around the clock without anyone approving each call.",
    "Back in July, Palantir’s CEO went on CNBC to promote a partnership with Nvidia built on open models, and spent most of the segment arguing that paying AI labs by the token means handing them both your bill and your data. Most of the coverage was about how angry he sounded. Four months later, the budget numbers say he was asking the right question.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "Do benchmark scores matter when choosing an AI model for finance?",
      summary: "Not much.",
      paragraphs: [
        "Benchmark scores swing with how each test is built, which makes them a weak basis for a finance decision. An open-weight model is one whose trained weights are published, so a company can download it and run it on its own servers. A closed model is available only through its maker’s paid API.",
        "The public “open vs. closed” debate is still mostly a benchmark argument, and this autumn it got louder. On November 4, the Chinese lab Moonshot made its Kimi K3.1 Pro model free to download, the most capable open model so far. A week earlier, Artificial Analysis, one of the most-watched AI scoreboards, changed how it tests models. Overnight, the lead that closed models hold over open ones grew from about 3 points to 12. No model changed; only the test did.",
        "If the scoreboard can swing that much on a rule change, it’s not what you should base the decision on. Not if you run finance at a $50 million company. For a CFO, the question was never “which model scores higher.” It’s “where does my data go when I ask a question about it, and who owns the meter I’m running on.”",
      ],
    },
    {
      id: "s2",
      num: "02",
      title: "How much AI work do open-weight models handle now?",
      summary: "On some platforms, most of it.",
      paragraphs: [
        "Open-weight models handled 71.5% of tokens on Vercel’s AI Gateway in September 2026, for 23% of the spend.",
        "Here’s the number that moved most since summer. Vercel routes production AI traffic between thousands of apps and the labs. In June, open-weight models ran 29% of its tokens on less than 4% of the spend. By September, they ran 71.5% of the tokens and 23% of the spend.",
        "In one quarter, open models went from a side experiment to most of the actual work, and the money started following.",
      ],
    },
    {
      id: "s3",
      num: "03",
      title: "Why do companies still spend most of their AI budget on closed models?",
      summary: "Partly quality, mostly habit.",
      paragraphs: [
        "Frontier models still lead on the hardest work, but many companies made a closed API their default without ever deciding where their data should sit.",
        "And yet the enterprise dollar is still flowing the other way. Menlo puts open models at 19% of enterprise usage but only 4% of model spend, while the big three labs took 69% of deployment dollars, up from 50% the year before. Some of that premium is earned: the hardest work still runs best on frontier models. But a lot of it is default.",
        "Most companies never separated two questions: which model is good enough for this task, and where is my data allowed to sit. They picked a closed API because it was the path of least resistance, and then the agents turned it into an open tab.",
        "I’ve watched this from the inside. A friend of mine had to pass an emergency budget resolution last year because his company’s AI bill blew past anything anyone had planned for: a metered, variable cost nobody had modeled, running on data his team probably shouldn’t have been pasting into a chat window in the first place. Menlo’s 2.5x is his story at the scale of the whole economy. You don’t control the bill, and you don’t fully control where your numbers went.",
      ],
    },
    {
      id: "s4",
      num: "04",
      title: "Which finance tasks should use open models, and which closed?",
      summary:
        "Routine, high-volume work suits a private open model; judgment calls suit a frontier model with a person reviewing.",
      paragraphs: [
        "So here’s where I’ve landed, after doing this every day with finance teams whose businesses depend on getting it right. This was never an “open vs. closed” question. It’s a “what does this specific task actually need” question, asked task by task.",
        "For the hard judgment calls, the kind a senior controller makes when something doesn’t reconcile, you want the strongest model available and a human in the loop. For the other 80% of what a finance team does every month, you don’t need the smartest model in the world. You need one you can run privately, on infrastructure you control, at a fixed monthly cost instead of a metered one, so your bank statements and your AR aging never leave your building.",
      ],
    },
    {
      id: "s5",
      num: "05",
      title: "What does it take to run open models privately?",
      summary: "It takes infrastructure, upkeep and controls.",
      paragraphs: [
        "Running open models privately isn’t free, and I won’t pretend it is.",
        "The weights cost nothing to download; running them does. You need servers or a private cloud you control, someone to keep the models patched and monitored, and the same access rules and audit trail you would expect of any finance system. In return you get a fixed, predictable cost and data that never leaves your walls.",
      ],
    },
    {
      id: "s6",
      num: "06",
      title: "Build for the six-week model",
      summary:
        "Assume today’s best model will be overtaken within weeks, and design so you can swap it.",
      paragraphs: [
        "This autumn alone, the top of the leaderboards changed hands more than once. If your workflows are hard-wired to one provider, every new release becomes a migration project. Keep the model behind a layer you control, keep your data and prompts portable, and test each new model against your own finance tasks rather than public benchmarks.",
      ],
    },
    {
      id: "s7",
      num: "07",
      title: "Common questions",
      paragraphs: [],
    },
  ],
  faqs: [
    {
      question: "What is an open-weight AI model?",
      answer:
        "An open-weight model is one whose trained weights are published, so a company can download it and run it on its own servers. A closed model is available only through its maker’s paid API, so your data and your bill both go to the provider.",
    },
    {
      question: "Are open-weight models good enough for finance work?",
      answer:
        "For routine, high-volume work such as reconciliations, consolidations and reformatting recurring reports, often yes. For complex judgment calls, such as a balance that won’t reconcile, a frontier model with a person reviewing the output is still the safer choice.",
    },
    {
      question: "Why did enterprise AI spending run over budget in 2026?",
      answer:
        "Menlo Ventures’ survey of roughly 400 enterprise AI buyers, published on 3 November 2026, found the average company planned to grow AI spend about 1.9x and actually grew it 4.7x. Most of the overshoot came from agents running on metered APIs without anyone approving each call.",
    },
    {
      question: "Is it cheaper to run AI models privately?",
      answer:
        "It is more predictable rather than free. Running a model privately turns a metered, variable cost into a fixed monthly one, but you still pay for infrastructure, maintenance and controls.",
    },
    {
      question: "How should a CFO decide between open and closed AI models?",
      answer:
        "Task by task. For each task, decide where the data is allowed to go and who controls the cost, then choose the least expensive model that does that task reliably, with outputs a person can check.",
    },
  ],
  sources: [
    {
      source: "Menlo Ventures, Annual survey of ~400 enterprise AI buyers",
      date: "3 Nov 2026",
    },
    {
      source: "Moonshot AI, Kimi K3.1 Pro open-weight release",
      date: "4 Nov 2026",
    },
    {
      source: "Artificial Analysis, Change to model testing methodology",
      date: "Late Oct 2026",
    },
    {
      source: "CNBC, Interview with Palantir’s CEO on open models",
      date: "Jul 2026",
    },
    {
      source: "Vercel AI Gateway, Production Index, June and September data",
      date: "Sep 2026",
    },
  ],
  sourcesCheckedDate: "14 Nov 2026",
  tags: [
    "AI strategy",
    "Open vs. closed models",
    "AI cost control",
    "Data privacy",
  ],
  authorBio: {
    name: "Naveen Agnihotri",
    role: "Founder & CEO, Plainflow",
    avatar: "/images/blog/author-naveen.webp",
    bio: "Naveen founded Plainflow to make consolidation and reporting faster and easier to trust for multi-entity finance teams. He works every day with CFOs and controllers on where AI fits in the close, and where it doesn’t.",
    publishedDate: "14 Nov 2026",
    updatedDate: "14 Nov 2026",
  },
};


export const blogContent: BlogPageContent = {
  metadata: {
    title: "Blog — Insights for the Multi-Entity CFO | Plainflow",
    description:
      "Practical writing on the close, consolidation, reporting and AI in finance, from the team building Plainflow and the finance leaders we work with.",
  },
  hero: {
    eyebrow: "The Plainflow blog",
    title: {
      lead: "Insights for the",
      highlight: "multi-entity CFO.",
    },
    description:
      "Practical writing on the close, consolidation, reporting and AI in finance, from the team building Plainflow and the finance leaders we work with.",
    badge: "New articles every week",
    articlesCount: 10,
    topicsCount: 6,
    mostReadTitle: "Most read this month",
  },
  featured: {
    slug: "open-vs-closed-ai",
    badge: "Featured",
    category: "AI strategy",
    date: "14 Nov 2026",
    isoDate: "2026-11-14",
    readTime: "7 min read",
    title:
      "The AI bill came in at 2.5x plan. Here’s the question CFOs should have asked first.",
    description:
      "Open models now do most of the work on some platforms, yet most enterprise AI dollars still go to closed APIs by default. For a CFO, the question that matters is where the data goes and who controls the meter.",
    plannedMultiple: "1.9x",
    actualMultiple: "4.7x",
    tagline: {
      lead: "Planned 1.9x.",
      highlight: "Spent 4.7x.",
    },
    author: blogAuthors.naveen,
    detail: openVsClosedAiDetail,
  },
  categories: [
    "All",
    "Close",
    "Consolidation",
    "Reporting",
    "AI in finance",
    "Product updates",
  ],
  articles: [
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
  guideBand: {
    eyebrow: "Free download",
    title: "Designing the modern AI finance stack",
    description:
      "Our field guide on designing the new AI finance stack goes deeper: 18 pages, free to download.",
    pagesCount: 18,
    coverImage: "/images/blog/ai-finance-stack-guide.webp",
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


