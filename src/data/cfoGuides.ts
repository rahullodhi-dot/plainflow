import { siteConfig } from "@/config/site";
import type { CfoGuidesPageContent } from "@/types";

/**
 * CFO Guides page copy and structure.
 * Sourced directly from CFOGuides.dc.html in the design prototype.
 *
 * Content is kept strictly separate from UI components per AGENTS.md.
 */
export const cfoGuidesContent: CfoGuidesPageContent = {
  metadata: {
    title: "CFO Guides & Playbooks | Plainflow",
    description:
      "Practical guides for finance leaders bringing AI into a multi-entity close. Choose the right stack, question every partner, and keep a close you can defend.",
  },
  hero: {
    eyebrow: "Resources · CFO Guides",
    title: {
      lead: "Clear thinking for",
      highlight: "complex finance.",
    },
    description:
      "Practical guides for finance leaders bringing AI into a multi-entity close. Choose the right stack, question every partner, and keep a close you can defend.",
  },
  guides: [
    {
      id: "ai-finance-stack",
      purpose: "For choosing your AI stack",
      title: "A CFO’s guide to designing the new AI finance stack",
      description:
        "Open versus closed. Vendor-hosted versus private. A practical way to decide which workloads need speed, which need control, and how to keep a close you can defend.",
      format: "Guide",
      pages: 13,
      image: "/images/cfo-guides/ai-finance-stack.webp",
      pdfUrl: "/documents/Plainflow-CFO-Field-Guide.pdf",
      backgroundImage: "/images/cfo-guides/background-night-city.webp",
      previewPages: [
        {
          page: 3,
          title: "Two layers, two decisions",
          description: "Why the model and the application are separate choices.",
          image: "/images/cfo-guides/ai-finance-stack-page-3.webp",
        },
        {
          page: 4,
          title: "Four ways to combine them",
          description: "Closed or open model, vendor-hosted or private deployment.",
          image: "/images/cfo-guides/ai-finance-stack-page-4.webp",
        },
        {
          page: 6,
          title: "The CFO stakes",
          description: "Data sovereignty, auditability and economic leverage.",
          image: "/images/cfo-guides/ai-finance-stack-page-6.webp",
        },
        {
          page: 12,
          title: "The evaluation framework",
          description: "Eight dimensions for placing each workload.",
          image: "/images/cfo-guides/ai-finance-stack-page-12.webp",
        },
      ],
    },
    {
      id: "evaluating-ai-partners",
      purpose: "For choosing an AI partner",
      title: "The CFO’s guide to evaluating AI partners",
      description:
        "What to ask before you sign, the controls to hold any partner to, and a practical way to bring AI into the close.",
      format: "Guide",
      pages: 10,
      image: "/images/cfo-guides/evaluating-ai-partners.webp",
      pdfUrl: "/documents/Plainflow-CFO-Guide-Evaluating-AI-Partners.pdf",
      backgroundImage: "/images/cfo-guides/background-boardroom.webp",
      previewPages: [
        {
          page: 2,
          title: "Thirty due-diligence questions",
          description: "Five topics, from hosting to commercial terms.",
          image: "/images/cfo-guides/evaluating-ai-partners-page-2.webp",
        },
        {
          page: 6,
          title: "Nine finance control principles",
          description: "Non-negotiables for any model type.",
          image: "/images/cfo-guides/evaluating-ai-partners-page-6.webp",
        },
        {
          page: 7,
          title: "A four-phase roadmap",
          description: "Start with mapping the close and defining risk.",
          image: "/images/cfo-guides/evaluating-ai-partners-page-7.webp",
        },
        {
          page: 8,
          title: "Architecture by workload",
          description: "A recommended starting point for seven finance workflows.",
          image: "/images/cfo-guides/evaluating-ai-partners-page-8.webp",
        },
      ],
    },
  ],
  guideLabels: {
    previewHeading: "Look inside",
    pageTemplate: "Page {page}",
    previewAltTemplate: "Page {page} of the guide: {title}",
    lengthTemplate: "{pages}-page PDF, free to download",
    downloadLabel: "Get the free guide",
  },
  downloadForm: {
    eyebrow: "Free CFO guide",
    title: {
      lead: "Let’s find",
      highlight: "your flow.",
    },
    description: "Tell us a little about your needs and get the guide instantly.",
    guideMetaTemplate: "{format} · {pages} pages · PDF",
    coverAlt: "Cover of the guide",
    closeLabel: "Close",
    fields: {
      firstName: { label: "First name", placeholder: "First name" },
      lastName: { label: "Last name", placeholder: "Last name" },
      email: { label: "Work email", placeholder: "you@company.com" },
      company: { label: "Company", placeholder: "Company name" },
      improve: {
        label: "What would you like to improve?",
        placeholder: "Select an option",
        options: [
          { value: "close", label: "Faster month-end close" },
          { value: "consolidation", label: "Multi-entity consolidation" },
          { value: "intercompany", label: "Intercompany and eliminations" },
          { value: "reporting", label: "Management and board reporting" },
          { value: "audit", label: "Audit and IPO readiness" },
          { value: "ai", label: "AI in our finance stack" },
          { value: "other", label: "Something else" },
        ],
      },
      notes: {
        label: "Anything else we should know?",
        optionalLabel: "(optional)",
        placeholder: "Your ERP systems, reporting challenges or timeline",
      },
    },
    requiredError: "Please fill in all required fields.",
    submitLabel: "Download the Guide",
    privacyNote: "We keep your details private.",
    success: {
      title: "Your guide is ready!",
      description: "Check your downloads folder for {fileName}.",
      openLabel: "Open PDF in new tab",
      thanks: "Thanks {firstName}. Our finance team will follow up if you need any help.",
    },
  },
  newsletter: {
    eyebrow: "The Plainflow Dispatch",
    title: "Every two weeks: one idea on multi-entity finance.",
    description:
      "One idea on multi-entity finance, one teardown of a real close, zero fluff. Join 3,200+ finance leaders.",
    privacyNote: "Unsubscribe any time. We never share your email.",
    buttonLabel: "Subscribe",
  },
  faq: {
    eyebrow: "Frequently asked",
    title: "Straight answers.",
    subtitle:
      "If it can’t be traced, it isn’t published. That goes for our answers too.",
    card: {
      title: "Still have a question?",
      description: "Ask Naveen directly on a 30-minute call.",
      buttonLabel: "Book a demo",
      buttonHref: siteConfig.bookDemoHref,
      allQuestionsLabel: "All questions →",
      allQuestionsHref: "/faq",
    },
    items: [
      {
        id: "free",
        number: "01",
        question: "Are the CFO Guides free?",
        answer: "Yes. Every CFO Guide is free to read.",
      },
      {
        id: "writer",
        number: "02",
        question: "Who writes the guides and blog?",
        answer:
          "Plainflow’s finance team, drawing on what we see working alongside multi-entity finance teams.",
      },
      {
        id: "share",
        number: "03",
        question: "Can I share a guide with my team?",
        answer: "Yes. Download the PDF and pass it on.",
      },
      {
        id: "what",
        number: "04",
        question: "What does Plainflow do?",
        answer:
          "Plainflow brings your ERPs, spreadsheets and entities into one trusted financial view, then automates the close and reporting around how your finance team actually works, including the exceptions.",
      },
      {
        id: "start",
        number: "05",
        question: "How does an engagement start?",
        answer:
          "With a conversation about how your finance team really works: your entities, systems, exceptions and workarounds. Book a 30-minute call with Naveen to begin.",
      },
    ],
  },
};
