import type { BlogArticleDetail } from "@/types";

/** Body of /blog/open-vs-closed-ai. */
export const openVsClosedAiDetail: BlogArticleDetail = {
  heroBannerImage: "/images/blog/hero-open-vs-closed.jpg",
  hero: {
    eyebrow: "Open vs. closed AI models",
    lead: "Planned 1.9x.",
    highlight: "Spent 4.7x.",
    bars: [
      { label: "Planned", value: "1.9x", percent: 40.4 },
      { label: "Actual", value: "4.7x", percent: 100, highlight: true },
    ],
    source: "Average enterprise AI spend growth, 2026 · Menlo Ventures, Nov 3, 2026",
  },
  shortAnswer: {
    question: "Should finance teams use open or closed AI models?",
    answer:
      "Both, chosen task by task. Run open-weight models privately for routine, high-volume work like reconciliations and consolidations, so financial data stays in-house at a fixed cost. Use frontier closed models, with a person reviewing, for complex judgment calls. Decide on where the data goes and who controls the cost, not on benchmark scores.",
  },
  relatedVideoId: "S2",
  relatedCaseStudy: {
    label: "Manufacturing case study: inventory valuation, 75% faster",
    href: "/case-studies/manufacturing-inventory-valuation",
  },
  keyTakeaways: [
    "AI spend ran about 2.5x over plan this year.",
    "Open models now do most of the work on some platforms.",
    "Enterprise dollars still default to closed APIs.",
    "Choose by task, and keep outputs checkable.",
  ],
  ctaTitle: "Find out which of your finance work can run privately.",
  leadParagraphs: [
    "On November 3, Menlo Ventures published its annual survey of roughly 400 enterprise AI buyers, and one finding belongs on every CFO’s wall. The average company planned to grow its AI spend about 1.9x this year. It actually grew it 4.7x: roughly two and a half times plan. Most of the overshoot came from agents, software that runs on the meter around the clock without anyone approving each call.",
    "Back in July, Palantir’s CEO went on CNBC to promote a partnership with Nvidia built on open models, and spent most of the segment arguing that paying AI labs by the token means handing them both your bill and your data. Most of the coverage was about how angry he sounded. Four months later, the budget numbers say he was asking the right question.",
  ],
  sections: [
    {
      id: "s1",
      title: "Do benchmark scores matter when choosing an AI model for finance?",
      tocLabel: "The wrong argument",
      blocks: [
        "Benchmark scores swing with how each test is built, which makes them a weak basis for a finance decision. An open-weight model is one whose trained weights are published, so a company can download it and run it on its own servers. A closed model is available only through its maker’s paid API.",
        "The public “open vs. closed” debate is still mostly a benchmark argument, and this autumn it got louder. On November 4, the Chinese lab Moonshot made its Kimi K3.1 Pro model free to download, the most capable open model so far. A week earlier, Artificial Analysis, one of the most-watched AI scoreboards, changed how it tests models. Overnight, the lead that closed models hold over open ones grew from about 3 points to 12. No model changed; only the test did.",
        "If the scoreboard can swing that much on a rule change, it’s not what you should base the decision on. Not if you run finance at a $50 million company. For a CFO, the question was never “which model scores higher.” It’s “where does my data go when I ask a question about it, and who owns the meter I’m running on.”",
      ],
    },
    {
      id: "s2",
      title: "How much AI work do open-weight models handle now?",
      tocLabel: "Open models do the work",
      blocks: [
        "Open-weight models handled 71.5% of tokens on Vercel’s AI Gateway in September 2026, for 23% of the spend.",
        "Here’s the number that moved most since summer. Vercel routes production AI traffic between thousands of apps and the labs. In June, open-weight models ran 29% of its tokens on less than 4% of the spend. By September, they ran 71.5% of the tokens and 23% of the spend.",
        "In one quarter, open models went from a side experiment to most of the actual work, and the money started following.",
        {
          type: "barChart",
          title: "Open-weight share, Vercel AI Gateway",
          source: "Source: Vercel Production Index",
          groups: [
            {
              label: "Jun 2026",
              bars: [
                { label: "Share of tokens (the work)", value: "29%", percent: 29, highlight: true },
                { label: "Share of spend (the money)", value: "<4%", percent: 4 },
              ],
            },
            {
              label: "Sep 2026",
              bars: [
                { label: "Share of tokens (the work)", value: "71.5%", percent: 71.5, highlight: true },
                { label: "Share of spend (the money)", value: "23%", percent: 23 },
              ],
            },
          ],
          note: "Data as of Sep 2026",
        },
      ],
    },
    {
      id: "s3",
      title: "Why do companies still spend most of their AI budget on closed models?",
      tocLabel: "Money defaults to closed",
      blocks: [
        "Frontier models still lead on the hardest work, but many companies made a closed API their default without ever deciding where their data should sit.",
        "And yet the enterprise dollar is still flowing the other way. Menlo puts open models at 19% of enterprise usage but only 4% of model spend, while the big three labs took 69% of deployment dollars, up from 50% the year before. Some of that premium is earned: the hardest work still runs best on frontier models. But a lot of it is default.",
        {
          type: "stats",
          items: [
            { value: "19%", label: "of enterprise AI usage runs on open models" },
            { value: "4%", label: "of model spend goes to them" },
            { value: "69%", label: "of deployment dollars went to the big three labs" },
          ],
        },
        "Most companies never separated two questions: which model is good enough for this task, and where is my data allowed to sit. They picked a closed API because it was the path of least resistance, and then the agents turned it into an open tab.",
        "I’ve watched this from the inside. A friend of mine had to pass an emergency budget resolution last year because his company’s AI bill blew past anything anyone had planned for: a metered, variable cost nobody had modeled, running on data his team probably shouldn’t have been pasting into a chat window in the first place. Menlo’s 2.5x is his story at the scale of the whole economy. You don’t control the bill, and you don’t fully control where your numbers went.",
      ],
    },
    {
      id: "s4",
      title: "Which finance tasks should use open models, and which closed?",
      tocLabel: "Ask what each task needs",
      blocks: [
        "So here’s where I’ve landed, after doing this every day with finance teams whose businesses depend on getting it right. This was never an “open vs. closed” question. It’s a “what does this specific task actually need” question, asked task by task.",
        "For the hard judgment calls, the kind a senior controller makes when something doesn’t reconcile, you want the strongest model available and a human in the loop. For the other 80% of what a finance team does every month, you don’t need the smartest model in the world. You need one you can run privately, on infrastructure you control, at a fixed monthly cost instead of a metered one, so your bank statements and your AR aging never leave your building.",
        {
          type: "cards",
          items: [
            { tag: "Private model", title: "Reconciliations" },
            { tag: "Private model", title: "Consolidations" },
            { tag: "Private model", title: "Reformatting", note: "the same report, again" },
            {
              tag: "Frontier + human",
              title: "Judgment calls",
              note: "that don’t reconcile",
              highlight: true,
            },
          ],
        },
      ],
    },
    {
      id: "s5",
      title: "What does it take to run open models privately?",
      tocLabel: "Private isn’t free",
      blocks: [
        "Running open models privately isn’t free, and I won’t pretend it is.",
        "The weights cost nothing to download; running them does. You need servers or a private cloud you control, someone to keep the models patched and monitored, and the same access rules and audit trail you would expect of any finance system. In return you get a fixed, predictable cost and data that never leaves your walls.",
        {
          type: "checklist",
          title: "Before you move a workload in-house",
          items: [
            "Where will the model run, and who can reach the data?",
            "Who keeps it patched, monitored and up to date?",
            "How is every output checked before it hits the ledger?",
            "What does it cost per month, all in, at full volume?",
          ],
        },
      ],
    },
    {
      id: "s6",
      title: "Build for the six-week model",
      tocLabel: "Build for the six-week model",
      blocks: [
        "This autumn alone, the top of the leaderboards changed hands more than once. If your workflows are hard-wired to one provider, every new release becomes a migration project. Keep the model behind a layer you control, keep your data and prompts portable, and test each new model against your own finance tasks rather than public benchmarks.",
      ],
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
        "Menlo Ventures’ survey of roughly 400 enterprise AI buyers, published on November 3, 2026, found the average company planned to grow AI spend about 1.9x and actually grew it 4.7x. Most of the overshoot came from agents running on metered APIs without anyone approving each call.",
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
      date: "Nov 3, 2026",
    },
    {
      source: "Moonshot AI, Kimi K3.1 Pro open-weight release",
      date: "Nov 4, 2026",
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
  sourcesCheckedDate: "Nov 14, 2026",
  tags: [
    "AI strategy",
    "Open vs. closed models",
    "AI cost control",
    "Data privacy",
  ],
};
