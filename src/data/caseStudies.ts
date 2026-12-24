import { siteConfig } from "@/config/site";
import type { CaseStudiesPageContent } from "@/types";

/**
 * Case studies page copy and structure.
 * Sourced directly from CaseStudies.dc.html in the design prototype.
 *
 * Content is kept strictly separate from UI components per AGENTS.md.
 */
export const caseStudiesContent: CaseStudiesPageContent = {
  metadata: {
    title: "Case Studies | Plainflow",
    description:
      "What happens when enterprise finance teams run Plainflow in production: faster closes, automated exceptions, full auditability.",
  },
  hero: {
    eyebrow: "Customer stories",
    title: {
      lead: "Proof,",
      highlight: "not promises.",
    },
    description:
      "How finance teams close faster and report with confidence.",
    storyCta: {
      label: "Read the stories",
      href: "#stories",
    },
    metrics: [],
    stage: {
      command: "Consolidate Q3 across 35 entities",
      systems: [
        { name: "SAP", country: "DE", x0: "25.4375rem", y0: "-14.75rem", x1: "0rem", y1: "-8.4375rem", delay: "0.0s" },
        { name: "NetSuite", country: "US", x0: "32.125rem", y0: "-3.5rem", x1: "7rem", y1: "-7.3125rem", delay: "0.12s" },
        { name: "Excel", country: "UK", x0: "30.25rem", y0: "8.75rem", x1: "12.1875rem", y1: "-4.25rem", delay: "0.24s" },
        { name: "Oracle", country: "SG", x0: "20.1875rem", y0: "18.625rem", x1: "14.0625rem", y1: "0rem", delay: "0.36s" },
        { name: "Xero", country: "AU", x0: "4.75rem", y0: "23.5rem", x1: "12.1875rem", y1: "4.1875rem", delay: "0.05s" },
        { name: "QuickBooks", country: "CA", x0: "-11.9375rem", y0: "22.0625rem", x1: "7rem", y1: "7.3125rem", delay: "0.17s" },
        { name: "Sage", country: "FR", x0: "-25.4375rem", y0: "14.75rem", x1: "0rem", y1: "8.4375rem", delay: "0.29s" },
        { name: "Tally", country: "IN", x0: "-32.125rem", y0: "3.5rem", x1: "-7rem", y1: "7.3125rem", delay: "0.41s" },
        { name: "Dynamics", country: "AE", x0: "-30.25rem", y0: "-8.75rem", x1: "-12.1875rem", y1: "4.25rem", delay: "0.1s" },
        { name: "Excel", country: "JP", x0: "-20.1875rem", y0: "-18.625rem", x1: "-14.0625rem", y1: "0rem", delay: "0.22s" },
        { name: "SAP", country: "BR", x0: "-4.75rem", y0: "-23.5rem", x1: "-12.1875rem", y1: "-4.25rem", delay: "0.34s" },
        { name: "NetSuite", country: "MX", x0: "11.9375rem", y0: "-22.0625rem", x1: "-7.0625rem", y1: "-7.3125rem", delay: "0.46s" },
      ],
      plCard: {
        title: "Consolidated P&L · Q3",
        entitiesLabel: "35 entities",
        rows: [
          { label: "Revenue", value: "$482.6M", percent: 100, delay: "0.0s" },
          { label: "Gross margin", value: "61.4%", percent: 61, delay: "0.1s" },
          { label: "Operating expenses", value: "$171.2M", percent: 36, delay: "0.2s" },
          { label: "EBITDA", value: "$124.9M", percent: 26, delay: "0.3s" },
        ],
        footer: {
          label: "Close completed in",
          value: "4 days",
        },
      },
      chips: [
        "Intercompany eliminated",
        "FX translated",
        "Board pack ready",
      ],
      videoCtaLabel: "Customer videos",
      videoImages: [
        "/images/case-studies/indospace.jpg",
        "/images/case-studies/integris.jpg",
        "/images/case-studies/mediamint.jpg",
      ],
    },
  },
  resultsStrip: {
    eyebrow: "The outcome",
    beforeLabel: "Before:",
  },
  stories: {
    eyebrow: "Customer stories",
    title: "How finance teams got there.",
    linkLabel: "Read the full story",
    numberLabel: "Story",
  },
  studies: [
    {
      id: "s1", number: "01", slug: "indospace", industry: "Real estate · Fund reporting", company: "IndoSpace",
      heading: "Automate quarterly investor reporting with source-level traceability.",
      lead: "A Singapore-based real estate fund manager turned three quarterly co-investor reports from manual rebuilds into review-ready documents.",
      challenge: "Seven teams sent PDFs and spreadsheets, often weeks after quarter-end. The first report was due in 15 days.",
      whatPlainflowDid: "AI reads leases and supporting documents; fixed, auditable rules do the calculations. Every extracted value links back to its source.",
      quote: { text: "The reports are now structured and consistent, and our team can focus on reviewing the results rather than rebuilding them.", speaker: "Alfred Wu", role: "Analyst, Fund Management" },
      image: "/images/case-studies/indospace.jpg", badge: { value: "95%", label: "less Excel work" },
      metrics: [{ label: "Less Excel work", value: "95%" }, { label: "Tested items", value: "85 / 85" }, { label: "Build time", value: "7 weeks" }],
      detail: { customerTag: "IS", challengeParagraphs: ["The fund team delivered quarterly co-investor reports from PDFs and spreadsheets supplied by seven teams. Analysts rebuilt a master workbook by hand to meet a 15-day deadline."], steps: [{ number: "01", title: "Prove it on past quarters", description: "March and June reports were rebuilt and compared cell by cell." }, { number: "02", title: "AI reads, rules calculate", description: "AI extracts lease terms while fixed rules perform auditable calculations." }, { number: "03", title: "Keep people in control", description: "Source disagreements are flagged for review, and people approve the final report." }], outcomeStatement: "Quarterly investor reports are review-ready, with every extracted figure traceable to its source.", before: ["Reports rebuilt from seven teams’ files", "Several days spent preparing each report", "Failed lookups could appear as zero"], after: ["95% less Excel work", "Three reports generated for review", "85 tested items matched"], outcomeStats: ["95%", "3", "85"], videoTitle: "Quarterly investor reports, traceable to source.", videoPoster: "/images/case-studies/indospace.jpg" },
    },
    {
      id: "s2", number: "02", slug: "calibre", industry: "Manufacturing · Inventory valuation", company: "Calibre",
      heading: "Accelerate inventory valuation by 75%, without replacing your ERP.",
      lead: "A specialty chemicals manufacturer cut monthly inventory valuation from two full days to half a day using its existing ERP.",
      challenge: "Stock valuation took two days each month, cash positions were rebuilt every morning, and receipts were matched only monthly.",
      whatPlainflowDid: "Plainflow connected to the current ERP and processed bank letters and scanned plant documents. Finance reviews exceptions.",
      quote: { text: "The Plainflow team helped us automate financial and management reporting, reduce dependence on manual processes and strengthen our reporting controls.", speaker: "Ashutosh Lenka", role: "CEO’s Office, Specialty chemicals manufacturer" },
      image: "/images/case-studies/calibre.jpg", badge: { value: "75%", label: "faster valuation" },
      metrics: [{ label: "Faster valuation", value: "75%" }, { label: "Receipts matched", value: "62%" }, { label: "First automation", value: "8 weeks" }],
      detail: { customerTag: "CA", challengeParagraphs: ["Stock valuation took two days each month. Treasury rebuilt cash positions every morning, and receipts were matched to invoices only monthly."], steps: [{ number: "01", title: "Connect what exists", description: "Plainflow connected to the existing ERP and source documents without waiting for a replacement." }, { number: "02", title: "AI reads, rules calculate", description: "AI reads documents while fixed rules calculate values and cash." }, { number: "03", title: "Review exceptions", description: "Finance reviews flagged exceptions and keeps control of each workflow." }], outcomeStatement: "Monthly inventory valuation now takes half a day instead of two full days.", before: ["Two days for monthly valuation", "Cash positions rebuilt each morning", "Receipts matched only monthly"], after: ["75% faster valuation", "Connected cash workflows", "62% of receipts matched automatically"], outcomeStats: ["75%", "Daily", "62%"], videoTitle: "Inventory valuation, on the ERP they already had.", videoPoster: "/images/case-studies/calibre.jpg" },
    },
    {
      id: "s3", number: "03", slug: "mediamint", industry: "Media services · Payroll · Client profitability", company: "MediaMint",
      heading: "Reduce client margin reporting from days to about 30 minutes.",
      lead: "A 3,000-person media services company replaced manual payroll consolidation and client margin reporting with 14 automated workflows.",
      challenge: "Finance spent three to five days calculating client profitability while payroll from seven countries arrived in different formats.",
      whatPlainflowDid: "Plainflow works with existing files and systems. AI interprets payroll documents; fixed rules calculate and teams review exceptions.",
      quote: { text: "The real value Plainflow has brought is the consistency and visibility to finance processes across our global offices, from country to country and client to client.", speaker: "Sanay Baliga", role: "Chief Financial Officer, Media services company" },
      image: "/images/case-studies/mediamint.jpg", badge: { value: "98%", label: "faster margin reports" },
      metrics: [{ label: "Faster reports", value: "98%" }, { label: "Automated workflows", value: "14" }, { label: "First automation", value: "7 weeks" }],
      detail: { customerTag: "MM", challengeParagraphs: ["Finance spent three to five days each month calculating client profitability. Payroll arrived from seven countries in different formats, and acquisitions added more systems."], steps: [{ number: "01", title: "Connect existing sources", description: "Bring payroll and finance data together from the files and systems already in use." }, { number: "02", title: "Standardise and calculate", description: "AI interprets payroll documents and proposes matches; fixed rules perform calculations." }, { number: "03", title: "Review exceptions", description: "Preparer and checker roles keep finance in control of the results." }], outcomeStatement: "Key monthly margin reports now take about 30 minutes instead of several days.", before: ["Three to five days for margin reports", "Payroll arrived in different formats", "Manual finance administration"], after: ["About 30-minute reports", "Payroll consolidated across seven countries", "14 automated workflows"], outcomeStats: ["30m", "7", "14"], videoTitle: "Client margin reporting in about 30 minutes.", videoPoster: "/images/case-studies/mediamint.jpg" },
    },
    {
      id: "s4", number: "04", slug: "integris", industry: "Medical technology · Multi-entity consolidation", company: "Integris",
      heading: "Automate financial consolidation across 35 companies and 10 countries.",
      lead: "A medical technology group reduced reporting time by 70% across 48 sets of books and four accounting platforms.",
      challenge: "Controllers exported trial balances and built schedules by hand across 35 companies, 48 sets of books and four ERP platforms.",
      whatPlainflowDid: "Plainflow connects read-only to each ERP, standardises data, matches intercompany transactions and prepares schedules for approval.",
      quote: { text: "This work with the Plainflow team gave us a stronger foundation for both speed and accuracy, aligning KPIs and providing timely visibility across divisions and countries for our IPO readiness.", speaker: "Probir Das", role: "Group CEO" },
      image: "/images/case-studies/integris.jpg", badge: { value: "70%", label: "faster reporting" },
      metrics: [{ label: "Faster reporting", value: "70%" }, { label: "Sets of books", value: "48" }, { label: "First parallel run", value: "5 weeks" }],
      detail: { customerTag: "IN", challengeParagraphs: ["Thirty-five companies kept 48 sets of books across four ERP platforms. Controllers exported trial balances and built schedules by hand."], steps: [{ number: "01", title: "Connect each ERP", description: "Read-only connections bring data from all four accounting platforms together." }, { number: "02", title: "Standardise and reconcile", description: "Plainflow standardises the data and matches intercompany transactions." }, { number: "03", title: "Approve every stage", description: "Consolidation schedules are prepared for controller review and approval." }], outcomeStatement: "Financial reporting time fell by 70% across the group.", before: ["Manual exports across four ERPs", "Schedules built by hand", "More than 100 hours at one entity"], after: ["Connected data collection", "Automated intercompany matching", "70% faster reporting"], outcomeStats: ["70%", "48", "4"], videoTitle: "Financial consolidation across 35 companies.", videoPoster: "/images/case-studies/integris.jpg" },
    },
    {
      id: "s5", number: "05", slug: "wingify", industry: "SaaS · Month-end close · Finance operations", company: "Wingify",
      heading: "Turn month-end close from inbox chasing into a controlled workflow.",
      lead: "A SaaS company connected five finance workflows to replace fragmented email, messaging and spreadsheet processes.",
      challenge: "A three-person accounts payable team spent the first days of each month chasing inputs from eight departments.",
      whatPlainflowDid: "Plainflow processes existing bank, card and finance files. AI suggests matches, rules calculate and each workflow has reviewer approval.",
      quote: { text: "My intention was to ensure that we are building a solution that genuinely reduces manual effort for AP while strengthening vendor verification and controls, rather than simply shifting the existing activities from Excel to another platform.", speaker: "Gaurav Pahwa", role: "Assistant Director – Accounting, Accounts Payable" },
      image: "/images/case-studies/wingify.jpg", badge: { value: "5", label: "workflows, one platform" },
      metrics: [{ label: "Workflows live", value: "5" }, { label: "Actions tracked", value: "1,915" }, { label: "Scope to first close", value: "~5 weeks" }],
      detail: { customerTag: "WI", challengeParagraphs: ["A three-person accounts payable team spent the first three to four working days of each month chasing inputs from eight departments. Treasury, revenue assurance and tax also relied on spreadsheets."], steps: [{ number: "01", title: "Connect existing files", description: "Process bank, card and finance files in their current formats." }, { number: "02", title: "Match and calculate", description: "AI suggests merchants and matches while fixed rules perform calculations." }, { number: "03", title: "Keep clear ownership", description: "Maker, reviewer and approver roles create a controlled workflow." }], outcomeStatement: "Five connected workflows bring clearer ownership and exception-led month-end review.", before: ["Inputs chased across eight departments", "Finance processes split across spreadsheets", "Manual processing of every transaction"], after: ["Five workflows live", "1,915 actions tracked in 30 days", "Review focused on exceptions"], outcomeStats: ["5", "1,915", "~5 wks"], videoTitle: "A controlled workflow for month-end close.", videoPoster: "/images/case-studies/wingify.jpg" },
    },
  ],
  voices: {
    eyebrow: "Customer voices",
      title: "Hear it from the people who run the close.",
    subtitle:
      "Finance leaders on what changed when consolidation stopped being a monthly fire drill.",
    featured: {
      id: "v-feat",
      title: "A word from our customers",
      speaker: "Alfred Wu",
      role: "IndoSpace · Fund management",
      tag: "Featured",
      poster: "/images/case-studies/indospace.jpg",
    },
    videos: [
      {
        id: "v1",
        title: "Quarterly investor reports, traceable to source",
        speaker: "Alfred Wu",
        role: "IndoSpace · Fund management",
        tag: "IS",
        poster: "/images/case-studies/indospace.jpg",
      },
      {
        id: "v2",
        title: "How a medical technology group consolidates 35 companies",
        speaker: "Probir Das",
        role: "Group CEO",
        tag: "IN",
        poster: "/images/case-studies/integris.jpg",
      },
      {
        id: "v3",
        title: "How a media services company cut margin reporting from days to 30 minutes",
        speaker: "Sanay Baliga",
        role: "MediaMint · Chief Financial Officer",
        tag: "MM",
        poster: "/images/case-studies/mediamint.jpg",
      },
    ],
  },
  testimonials: {
    eyebrow: "In their words",
    title: "What finance leaders say.",
    quotes: [
      {
        quote: "The reports are now structured and consistent, and our team can focus on reviewing the results rather than rebuilding them.",
        speaker: "Alfred Wu",
        role: "IndoSpace · Fund management",
        tag: "IS",
      },
      {
        quote: "The Plainflow team helped us automate financial and management reporting, reduce dependence on manual processes and strengthen our reporting controls.",
        speaker: "Ashutosh Lenka",
        role: "CEO’s Office, Specialty chemicals manufacturer",
        tag: "CA",
      },
      {
        quote: "The real value Plainflow has brought is the consistency and visibility to finance processes across our global offices, from country to country and client to client.",
        speaker: "Sanay Baliga",
        role: "MediaMint · Chief Financial Officer",
        tag: "MM",
      },
      {
        quote: "This work with the Plainflow team gave us a stronger foundation for both speed and accuracy, aligning KPIs and providing timely visibility across divisions and countries for our IPO readiness.",
        speaker: "Probir Das",
        role: "Group CEO, Integris",
        tag: "IN",
      },
      {
        quote: "My intention was to ensure that we are building a solution that genuinely reduces manual effort for AP while strengthening vendor verification and controls, rather than simply shifting the existing activities from Excel to another platform.",
        speaker: "Gaurav Pahwa",
        role: "Assistant Director – Accounting, Wingify",
        tag: "WI",
      },
    ],
  },
  faq: {
    eyebrow: "Frequently asked",
    title: "Straight answers.",
    subtitle:
      "If it can’t be traced, it isn’t published. That goes for our answers too.",
    card: {
      title: "Don’t see yours?",
      description: "Browse every question we get asked.",
      buttonLabel: "Book a demo",
      buttonHref: siteConfig.bookDemoHref,
      allQuestionsLabel: "All questions →",
      allQuestionsHref: "/faq",
    },
    items: [
      {
        id: "results",
        number: "01",
        question: "What results have customers seen?",
        answer:
          "A real estate fund manager cut quarterly investor reporting work by 95%. A chemicals manufacturer made inventory valuation 75% faster. A media services company cut client margin reporting from days to about 30 minutes. A medical technology group reduced reporting time by 70% across 48 sets of books, and a SaaS company turned month-end close into a controlled workflow.",
      },
      {
        id: "time",
        number: "02",
        question: "How long until we see results?",
        answer:
          "Customers reached their first automated workflow in five to eight weeks. How quickly you get there depends on how many entities and systems you run; we map that with you on the first call.",
      },
      {
        id: "industries",
        number: "03",
        question: "Which industries does Plainflow work with?",
        answer:
          "Our published stories come from real estate, manufacturing, media services, medical technology and SaaS. The common thread isn’t the industry; it’s complexity across entities, systems and exceptions.",
      },
      {
        id: "ref",
        number: "04",
        question: "Can we speak to a Plainflow customer?",
        answer:
          "Ask on your demo call. Where we can, we’ll connect you with a customer whose structure is close to yours.",
      },
      {
        id: "diff",
        number: "05",
        question: "How is Plainflow different from other finance automation tools?",
        answer:
          "Most tools automate the documented SOP. The SOP is 80% of the work. The job is the messy 20%: the exceptions, workarounds and judgment calls your team carries in their heads. Plainflow captures those first, then automates.",
      },
    ],
  },
  cta: {
    eyebrow: "Your story is next",
    title: "See it run on your own entities.",
    subtitle:
      "Book a 30-minute walkthrough and we will show you what your close could look like.",
    primaryCta: {
      label: "Book a demo",
      href: siteConfig.bookDemoHref,
    },
    secondaryCta: {
      label: "Browse CFO Guides",
      href: "/cfo-guides",
    },
  },
};
