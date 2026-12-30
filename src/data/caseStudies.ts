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
        "Board packet ready",
      ],
    },
  },
  backLabel: "Case studies",
  keyResultsLabel: "Key results",
  article: {
    impact: { eyebrow: "The result", title: "The impact.", railLabel: "The impact" },
    quote: { railLabel: "In their words" },
    challenge: {
      eyebrow: "The challenge",
      title: "What was the business challenge?",
      railLabel: "The challenge",
      messyPartsLabel: "What made it difficult",
    },
    approach: {
      eyebrow: "How it works",
      title: "The Plainflow approach.",
      railLabel: "The approach",
      uncoveredLabel: "What the team uncovered",
    },
    outcome: {
      eyebrow: "What changed",
      title: "Before and after.",
      railLabel: "Before and after",
      areaLabel: "Area",
      beforeLabel: "Before Plainflow",
      afterLabel: "With Plainflow",
    },
  },
  rail: {
    title: "On this page",
    cardTitle: "See it on your own entities.",
    cardText: "A 30-minute walkthrough with Naveen.",
    founder: {
      name: "Naveen Agnihotri",
      role: "Founder & CEO",
      href: "/about/naveen-agnihotri",
      image: "/images/naveen-agnihotri.webp",
      ariaLabel: "Naveen Agnihotri, Founder and CEO. Read his bio",
    },
  },
  related: {
    eyebrow: "More customer stories",
    title: "Keep reading.",
    railLabel: "More stories",
    allLabel: "All case studies",
    readingLabel: "Related reading:",
    solutionsLink: { label: "Product & Solutions", href: "/product-and-solutions" },
  },
  detailFaqTitle: "About this story.",
  detailCtaEyebrow: "How Plainflow can help you",
  stories: {
    eyebrow: "Customer stories",
    title: "How finance teams got there.",
    linkLabel: "Read the full story",
    numberLabel: "Story",
  },
  // Customers are never named on the site. `sector` stands in for the name everywhere.
  // Story copy follows the "Plainflow | Customer case studies" document.
  studies: [
    {
      id: "s1",
      number: "01",
      slug: "real-estate-fund-reporting",
      industry: "Real estate · Fund reporting",
      sector: "Real estate fund manager",
      shortSector: "Real estate",
      shortTitle: "Quarterly investor reports, traceable to source.",
      heading: "Automate quarterly investor reporting with source-level traceability.",
      lead: "A multi-billion dollar Singapore-based real estate fund manager reduced manual work across three quarterly co-investor reports by 95%. Plainflow now turns source documents into review-ready reports, with every figure traceable to its origin.",
      challenge: "Information from seven teams, spread across PDFs and spreadsheets, arrived weeks after quarter-end. Analysts rebuilt a master workbook by hand to meet a 15-day deadline.",
      whatPlainflowDid: "AI reads leases and supporting documents; fixed, auditable rules do the calculations. Every extracted value links back to its source sheet and cell, and the team reviews only what is flagged.",
      quote: {
        text: "The reports are now structured and consistent, and our team can focus on reviewing the results rather than rebuilding them.",
        fullText: "Our objective was for Plainflow to handle the bulk of the data processing and report preparation, allowing our team to focus primarily on reviewing, validating and making some quick adjustments before external submission. The reports are now structured and consistent, and our team can focus on reviewing the results rather than rebuilding them.",
        role: "Analyst, Fund Management",
      },
      image: "/images/case-studies/real-estate-fund.jpg",
      badge: { value: "95%", label: "less Excel work" },
      metrics: [
        { label: "Less Excel work", value: "95%" },
        { label: "Tested items matched", value: "85 / 85" },
        { label: "To build all three reports", value: "7 weeks" },
      ],
      detail: {
        customerTag: "RE",
        keyResults: [
          { value: "95%", label: "less Excel work on quarterly investor reports" },
          { value: "100%", label: "accuracy against the manual process, over multiple quarterly runs" },
          { value: "0", label: "dependence on key personnel after automation" },
          { value: "7 weeks", label: "to build all three reporting workflows" },
        ],
        impact: [
          "Plainflow automated three quarterly reports for a co-investor across four funds: an operations report, a fund performance report and a fee report. Instead of rebuilding spreadsheets from information supplied by seven teams, the finance team uploads the source files and reviews the items the platform flags.",
          "AI extracts information from leases and supporting documents; fixed, auditable rules perform the calculations. Each extracted value is linked to the source sheet and cell.",
        ],
        challengeParagraphs: [
          "The fund team had to deliver a first version of its quarterly co-investor reports 15 days after quarter-end, followed by a final version six days later. The information needed to produce those reports was spread across PDFs and spreadsheets from seven teams, often arriving several weeks after quarter-end.",
          "Analysts manually rebuilt a master workbook, entered new and renewed leases, checked building dates against development plans and incorporated fund valuations.",
        ],
        messyParts: [
          {
            title: "No shared names.",
            description: "Source systems did not share consistent identifiers: the same building, park or lease could appear under several names or codes.",
          },
          {
            title: "Complex leases.",
            description: "Lease economics were complex, with stepped rents, rent-free periods and minimum commitments that had to be interpreted to calculate effective rent and occupancy.",
          },
          {
            title: "Silent errors.",
            description: "Reporting involved multiple currencies, quarter calendars and fund structures. A failed spreadsheet lookup could return zero rather than an error, allowing a missing match to go unnoticed.",
          },
        ],
        steps: [
          {
            number: "01",
            title: "Validate against historical reporting",
            description: "Plainflow first rebuilt the March and June 2026 reports and compared the outputs cell by cell with reports already submitted. The September quarter then ran in parallel with the existing manual process while the team completed its review and sign-off.",
          },
          {
            number: "02",
            title: "Use AI for document reading, rules for calculations",
            description: "AI extracts 22 key terms from each lease and reads fee inputs, recording the source sheet and cell for each value. The platform checks those references. Valuations, fees and performance metrics are calculated using fixed rules rather than generative AI.",
          },
          {
            number: "03",
            title: "Make exceptions visible and keep people in control",
            description: "When source files disagree, Plainflow presents both values for review instead of silently choosing one. Uploads, edits and approvals are logged, and a person retains responsibility for approving and submitting the final report.",
          },
        ],
        uncovered: [
          "The validation process also exposed weaknesses in the legacy spreadsheets. Building codes entered with different hyphenation had caused some leases to be excluded from occupancy calculations. A decline in one development fee had also gone undetected. Plainflow now checks all 11 fee lines against prior quarters.",
        ],
        comparison: [
          { area: "Operations report", before: "5–6 days each quarter, including manual lease-to-property matching", after: "Generated from source files; team reviews flagged items" },
          { area: "Fund performance report", before: "About five working days in a 48-tab spreadsheet", after: "Co-investor template populated directly, one file per fund" },
          { area: "Fee report", before: "Four working papers retyped; currency and tax added manually", after: "Upload, review and download; no rekeying" },
          { area: "Validation", before: "A failed lookup could silently appear as zero", after: "No differences across 85 tested items in the core reporting template; fees matched to the cent" },
          { area: "Delivery", before: "No shared reporting workflow", after: "All three workflows built in about seven weeks; first sign-off in week eight" },
        ],
        cta: {
          title: "Accelerate investor reporting with the systems and data you already have.",
          subtitle: "Turn complex source documents into review-ready reports, with every figure traceable and ready for review.",
        },
        relatedArticle: { label: "Can AI be trusted with your numbers?", href: "/blog/can-ai-be-trusted-with-financial-numbers" },
        faq: [
          {
            question: "How much time did Plainflow save on quarterly investor reporting?",
            answer: "The operations report previously required five to six days each quarter, and the fund performance report took about five working days. Those reports are now generated from source files for review. The fee report no longer requires four working papers to be retyped. The project estimates 40–44 days of analyst time freed annually.",
          },
          {
            question: "What financial reporting processes were automated?",
            answer: "Plainflow automated three quarterly reports across four funds: the operations report covering leases, occupancy and valuations; the fund performance report; and the fee report.",
          },
          {
            question: "How does Plainflow reconcile inconsistent building and lease names?",
            answer: "A shared reference list connects the different names and identifiers used across source files. It currently contains 365 known variations, can be edited by the team and prompts users to resolve new names so the mapping can be reused.",
          },
          {
            question: "Does AI calculate the financial figures?",
            answer: "No. AI reads source documents and extracts information. Fixed rules calculate valuations, fees and KPIs. Extracted values are traceable to their source, and uncertain or conflicting information is sent for human review.",
          },
          {
            question: "How was accuracy validated?",
            answer: "Plainflow rebuilt historical quarters and compared results cell by cell with previously submitted reports. Testing found no differences across 85 items in the core reporting template, and fee calculations matched to the cent. A live quarter also ran alongside the manual process. These results describe the tested items and should not be read as a blanket guarantee of 100% accuracy.",
          },
        ],
      },
    },
    {
      id: "s2",
      number: "02",
      slug: "manufacturing-inventory-valuation",
      industry: "Manufacturing · Inventory valuation",
      sector: "Specialty chemicals manufacturer",
      shortSector: "Manufacturing",
      shortTitle: "Inventory valuation, on the ERP they already had.",
      heading: "Accelerate inventory valuation by 75%, without replacing your ERP.",
      lead: "A specialty chemicals manufacturer reduced monthly inventory valuation time from two full days to half a day by automating finance workflows on top of its existing ERP. In just eight weeks, the first workflow was approved, creating a foundation for automating cash forecasting, duplicate-payment checks and customer receipt matching.",
      challenge: "Stock valuation took two days each month, treasury rebuilt cash positions every morning, and receipts were matched to invoices only monthly, with the new ERP not expected until 2027.",
      whatPlainflowDid: "Plainflow connected to the current ERP and processed bank letters and scanned plant documents. AI reads the documents; fixed rules calculate values and cash; finance reviews exceptions.",
      quote: {
        text: "The Plainflow team helped us automate financial and management reporting, reduce dependence on manual processes and strengthen our reporting controls.",
        fullText: "We needed a daily live dashboard which can tell us if there are any fluctuations to those RM prices. Our reaction time was very high. The Plainflow team helped us automate financial and management reporting, reduce dependence on manual processes and strengthen our reporting controls.",
        role: "CEO’s Office",
      },
      image: "/images/case-studies/specialty-chemicals.jpg",
      badge: { value: "75%", label: "faster valuation" },
      metrics: [
        { label: "Faster valuation", value: "75%" },
        { label: "Receipts matched automatically", value: "62%" },
        { label: "To first automation", value: "8 weeks" },
      ],
      detail: {
        customerTag: "MF",
        keyResults: [
          { value: "75%", label: "faster inventory valuation" },
          { value: "100%", label: "accuracy against the manual process" },
          { value: "0", label: "key person dependency" },
          { value: "8 weeks", label: "to first automation" },
        ],
        impact: [
          "Plainflow moved four finance processes onto one platform: inventory valuation, daily cash visibility, duplicate-payment detection and customer receipt matching.",
          "Inventory valuation went from two full days each month to a guided process completed in half a day. Customer receipts are matched daily, with 62% matched automatically. Treasury receives a daily cash forecast, and payment runs are checked against 15 duplicate scenarios before release.",
        ],
        challengeParagraphs: [
          "The finance team was spending too much time reconstructing critical financial information. Stock valuation took two days each month, treasury rebuilt cash positions every morning, and customer receipts were matched to invoices only monthly.",
          "With the new ERP not expected until 2027, the business needed better visibility and control sooner.",
        ],
        messyParts: [
          {
            title: "Complex stock valuation.",
            description: "Product value depended on the quantity and cost of key raw materials, requiring 50–60 linked calculation steps and scanned work-in-progress sheets from plant teams.",
          },
          {
            title: "Fragmented global payments.",
            description: "Around 4,275 receipts a year came from more than 1,000 customers across 100+ countries, arriving through bank letters, statements and payment advice, with no direct bank data feed.",
          },
          {
            title: "Duplicate payments hiding in plain sight.",
            description: "Existing checks only caught exact invoice matches. Small differences, such as an extra space or punctuation mark, could make the same invoice appear new and pass through for payment.",
          },
        ],
        steps: [
          {
            number: "01",
            title: "Connect to existing systems and documents",
            description: "Plainflow used data from the company’s current ERP through APIs and processed bank letters, statements, payment advice and scanned plant documents. The team did not need to wait for the new ERP or standardize every source file first.",
          },
          {
            number: "02",
            title: "Separate document interpretation from financial logic",
            description: "AI reads source documents and identifies relevant information. Fixed, deterministic rules calculate inventory values and cash flows, perform receipt matching and test for duplicate payments. The same platform supports all four workflows.",
          },
          {
            number: "03",
            title: "Build review and control into each process",
            description: "Finance reviews exceptions rather than rechecking every transaction. Overrides require a reason, signed-off periods are locked, and results are returned in the team’s existing Excel formats.",
          },
        ],
        uncovered: [
          "The previous duplicate-payment control only identified invoices that matched exactly. It could miss a repeat invoice if the entry contained an extra space or a dot. Plainflow now checks 15 duplicate scenarios every morning and screens each payment run before processing.",
        ],
        comparison: [
          { area: "Inventory valuation", before: "Two full days each month; 50–60 dependent steps in Excel", after: "Guided 10-step workflow completed in half a day" },
          { area: "Customer receipts", before: "About 4,275 receipts matched to invoices monthly", after: "Daily matching; 62% matched automatically" },
          { area: "Cash position", before: "About 1.5 hours of manual work each morning, company by company", after: "Daily cash forecast generated each morning" },
          { area: "Duplicate payments", before: "Only exact duplicate invoices detected", after: "15 duplicate scenarios checked every morning" },
          { area: "Time to value", before: "Waiting for a new ERP expected in 2027", after: "First automation signed off eight weeks after the plan" },
        ],
        cta: {
          title: "Improve finance operations on the systems you already run.",
          subtitle: "Automate critical workflows without waiting for your next ERP.",
        },
        relatedArticle: { label: "Open vs. closed AI models", href: "/blog/open-vs-closed-ai" },
        faq: [
          {
            question: "How much faster is inventory valuation with Plainflow?",
            answer: "The monthly process went from two full days to half a day, a 75% reduction in processing time, using a guided 10-step workflow.",
          },
          {
            question: "Which finance processes does Plainflow automate?",
            answer: "The deployment covers inventory valuation across four plant units, daily cash position and forecasting, duplicate-payment checks, and matching customer receipts to invoices.",
          },
          {
            question: "Can Plainflow work before a new ERP is implemented?",
            answer: "Yes. Plainflow connected to the company’s existing ERP and processed its bank and plant documents. The team did not have to wait for the ERP implementation planned for 2027.",
          },
          {
            question: "How does Plainflow identify duplicate payments?",
            answer: "It checks 15 duplicate scenarios, including invoices that differ because of spacing or punctuation, and checks every payment run before processing.",
          },
          {
            question: "Does AI calculate inventory or cash figures?",
            answer: "No. AI reads documents and extracts relevant information. Fixed rules perform the calculations, and finance reviews exceptions. Overrides require a reason.",
          },
        ],
      },
    },
    {
      id: "s3",
      number: "03",
      slug: "media-services-client-profitability",
      industry: "Media services · Payroll · Client profitability",
      sector: "Media services company",
      shortSector: "Media services",
      shortTitle: "Client margin reports in about 30 minutes.",
      heading: "Reduce client margin reporting from three to five days to about 30 minutes.",
      lead: "A 3,000-person media services company replaced manual payroll consolidation, client margin reporting and finance administration with 14 automated workflows. Key monthly reports now take about 30 minutes instead of several days.",
      challenge: "Finance spent three to five days each month calculating client profitability, while payroll from seven countries arrived in different formats and every acquisition added new systems.",
      whatPlainflowDid: "Plainflow works with the files and systems already in use. AI interprets payroll documents and proposes matches; fixed rules calculate; preparer and checker roles keep finance in control.",
      quote: {
        text: "The real value Plainflow has brought is the consistency and visibility to finance processes across our global offices, from country to country and client to client.",
        fullText: "We operate across 7 countries, client contracts and engagements are different across every country, every client and across lines of business. The real value Plainflow has brought is the consistency and visibility to finance processes across our global offices, from country to country and client to client.",
        role: "Chief Financial Officer",
      },
      image: "/images/case-studies/media-services.jpg",
      badge: { value: "98%", label: "faster margin reports" },
      metrics: [
        { label: "Faster margin reports", value: "98%" },
        { label: "Automated workflows", value: "14" },
        { label: "To first automation", value: "7 weeks" },
      ],
      detail: {
        customerTag: "MS",
        keyResults: [
          { value: "98%", label: "faster client margin reports, payroll consolidation and MIS reporting pack" },
          { value: "Real time", label: "live dashboard for decision-making" },
          { value: "7 weeks", label: "to first automation" },
        ],
        impact: [
          "Plainflow automated 14 payroll, margin, reporting and payment workflows on one platform. Client margin reporting fell from three to five days to about 30 minutes. Payroll consolidation from seven countries and the management report each take about 30 minutes.",
          "Night-shift allowance checks dropped from four hours to five minutes, while card request tracking and payment-file preparation also became substantially faster. The time comparisons are based on the company’s own tracker.",
        ],
        challengeParagraphs: [
          "The finance team spent three to five days each month calculating client profitability, combining payroll, revenue and operating costs across accounts. Different contract structures meant staff costs had to be split across clients, while matching depended on people who knew the history behind client, billing and employee identifiers.",
          "Other processes were just as fragmented. Payroll came from seven countries in different formats, including a Polish-language PDF. Manual checks, payment preparation and card requests added to the workload. Meanwhile, acquisitions kept introducing new entities and systems, and a group-wide finance system was still months away.",
        ],
        messyParts: [
          {
            title: "Profitability depends on where people spend their time.",
            description: "Staff costs had to be allocated accurately across clients, sometimes splitting one employee’s time 20%, 30% or 40% across multiple accounts.",
          },
          {
            title: "The same client or employee can have multiple identities.",
            description: "Client names, billing IDs, revenue records and employee IDs didn’t always match. Connecting them required institutional knowledge that wasn’t documented.",
          },
          {
            title: "Growth kept adding complexity.",
            description: "Every acquisition brought new companies, payroll formats and accounting systems. Replacing them with one group-wide platform would take most of a year, but finance needed a solution within weeks.",
          },
        ],
        steps: [
          {
            number: "01",
            title: "Work with the files and systems already in use",
            description: "Plainflow processed payroll and accounting exports, finance mailbox content, ticketing data and shared spreadsheets without requiring teams to reformat the inputs. Outputs were returned in familiar Excel layouts, including the bank’s payment-file template.",
          },
          {
            number: "02",
            title: "Use AI to interpret; apply rules to calculate",
            description: "AI reads payroll documents, including the Polish-language PDF, and proposes client names and invoice matches. Extracted figures must be present in the source material. Fixed rules calculate payroll and margin outputs, and uncertain items are held for review rather than automatically accepted.",
          },
          {
            number: "03",
            title: "Put financial controls around every workflow",
            description: "Preparer and checker roles, additional approval for bank-detail changes, activity logs and dated versions of each run create a clear control trail. The platform operates in the company’s own cloud account.",
          },
        ],
        uncovered: [
          "The automation also surfaced data issues that manual processes had obscured. A rate sheet stored month headers as text, causing currency conversions to default to 1. The platform now reads the months correctly.",
          "It also separates client relabels from genuine financial changes and consolidates repeat card requests into the underlying payment, improving the quality of the information finance reviews.",
        ],
        comparison: [
          { area: "Client margin report", before: "3–5 days each month, rebuilt client by client", after: "About 30 minutes using locked monthly data" },
          { area: "Payroll across seven countries", before: "2–3 days reconciling seven formats manually", after: "About 30 minutes to produce one consolidated register" },
          { area: "Management report", before: "2–3 days", after: "About 30 minutes" },
          { area: "Night-shift allowance checks", before: "Four hours, checked manually", after: "Five minutes" },
          { area: "Card request tracking", before: "Four hours reviewing email threads", after: "10–12 minutes" },
          { area: "Bank payment file", before: "1–2 hours of manual preparation", after: "10–15 minutes in the bank’s required format" },
        ],
        cta: {
          title: "Bring consistency and control to complex finance operations.",
          subtitle: "Capture the rules and exceptions behind the numbers, and scale with confidence across clients, countries and systems.",
        },
        relatedArticle: { label: "Why AI pilots fail in finance", href: "/blog/why-ai-pilots-fail-in-finance" },
        faq: [
          {
            question: "How much time did Plainflow save on client margin reporting?",
            answer: "The monthly client margin report went from three to five days to about 30 minutes. Payroll consolidation and the management report each went from two to three days to about 30 minutes.",
          },
          {
            question: "What other processes were automated?",
            answer: "Fourteen workflows across payroll and people operations, payroll checks, client margin and management reporting, and payables. These include night-shift allowance checks, card request tracking and bank payment-file preparation.",
          },
          {
            question: "How does Plainflow consolidate payroll from seven countries?",
            answer: "Teams upload each country’s export in its existing format. AI reads source documents, while fixed rules standardize and match the information into a consolidated register. Finance reviews and locks each month.",
          },
          {
            question: "How does the platform handle different client and employee identifiers?",
            answer: "Plainflow uses matching logic and established mappings to connect different client, billing and employee identifiers. AI can suggest matches, while uncertain cases are routed to finance for confirmation.",
          },
          {
            question: "How are payroll and payment decisions controlled?",
            answer: "Fixed rules calculate results, and people review uncertain items. The workflow includes preparer and checker roles, an additional approver for bank-detail changes, and an activity log.",
          },
        ],
      },
    },
    {
      id: "s4",
      number: "04",
      slug: "medtech-multi-entity-consolidation",
      industry: "Medical technology · Multi-entity consolidation",
      sector: "Medical technology group",
      shortSector: "Medical technology",
      shortTitle: "One consolidation across 35 companies.",
      heading: "Automate multi-entity financial consolidation across 35 companies and 10 countries.",
      lead: "A growing medical technology group reduced financial reporting time by 70% by automating data collection, intercompany reconciliation and consolidation schedules across 48 sets of books. Plainflow connected four accounting platforms and standardized reporting across the group, without replacing existing systems.",
      challenge: "Thirty-five companies kept 48 sets of books across four ERP platforms. Controllers exported trial balances and built schedules by hand; at one entity the monthly close took more than 100 staff hours.",
      whatPlainflowDid: "Plainflow connects read-only to each ERP, standardizes the data, matches intercompany transactions and prepares consolidation schedules. Controllers approve every stage.",
      quote: {
        text: "This work with the Plainflow team gave us a stronger foundation for both speed and accuracy, aligning KPIs and providing timely visibility across divisions and countries for our IPO readiness.",
        fullText: "As we get to our listed company status, both speed and accuracy of Financial Reporting, in this case driven by the automation tool you have worked to synthesize together, will play a pivotal role. This work with the Plainflow team gave us a stronger foundation for both, aligning KPIs and providing timely visibility across divisions and countries for our IPO readiness.",
        role: "Group CEO",
      },
      image: "/images/case-studies/medical-technology.jpg",
      badge: { value: "70%", label: "faster reporting" },
      metrics: [
        { label: "Faster reporting", value: "70%" },
        { label: "Sets of books", value: "48" },
        { label: "To first parallel run", value: "5 weeks" },
      ],
      detail: {
        customerTag: "MT",
        keyResults: [
          { value: "70%", label: "faster financial reporting" },
          { value: "100%", label: "accuracy, checked in three parallel runs against the manual close" },
          { value: "5 weeks", label: "to the first parallel run" },
        ],
        impact: [
          "Plainflow created a consistent financial reporting process across 35 companies and 48 sets of books, connecting four accounting platforms without replacing the underlying ERPs. It automated the collection, mapping and validation of entity-level financial data, identified intercompany transactions and generated supporting consolidation schedules. Controllers retained approval authority at every stage.",
          "Three parallel runs validated the automated process against the manual close. Testing also identified previously undetected data issues, including 896 failed rows that the existing consolidation software had marked as successful.",
        ],
        challengeParagraphs: [
          "The group needed to close and consolidate the accounts of 35 companies across 10 countries, using four sub-group consolidations and multiple audit firms. Each company maintained its books in its own accounting system, local currency and reporting environment.",
          "Controllers exported trial balances and built supporting schedules manually before uploading them into the group’s consolidation software. At one entity, the monthly close required more than 100 staff hours.",
        ],
        messyParts: [
          {
            title: "Different entities, different financial rules.",
            description: "Thirty-five companies maintained 48 sets of books across four ERP platforms (SAP Business One, Microsoft Dynamics NAV, Exact and Xero) and different local accounting conventions. Controllers had to extract, map and standardize each entity’s financial data before it could be consolidated.",
          },
          {
            title: "Intercompany transactions had to reconcile across entities.",
            description: "Every related-party transaction had to be identified, matched on both sides, disclosed correctly and eliminated during consolidation. Different account codes, descriptions and data formats made this difficult to manage manually.",
          },
          {
            title: "Every acquisition added another layer of complexity.",
            description: "New companies brought new accounting systems, reporting structures and local practices. The group needed to consolidate across multiple sub-groups and audit firms while preserving existing ERPs as the source of truth.",
          },
        ],
        steps: [
          {
            number: "01",
            title: "Connect and standardize data across entities",
            description: "Plainflow established read-only connections to SAP Business One, Microsoft Dynamics NAV, Exact and Xero across 48 sets of books. Excel uploads were used where a direct connection was not available. The existing ERP systems remained the source of truth.",
          },
          {
            number: "02",
            title: "Automate intercompany reconciliation and consolidation schedules",
            description: "AI identifies potential intercompany transactions from descriptions and suggests matches. Deterministic rules map accounts, align reporting periods, validate balances and prepare supporting schedules for consolidation. Exceptions are routed to controllers for review.",
          },
          {
            number: "03",
            title: "Maintain control at both entity and group level",
            description: "Controllers review and approve outputs before they enter the consolidation process. Signed-off periods are locked, with documented steps and audit trails supporting consistent reporting across the group.",
          },
        ],
        uncovered: [
          "Parallel testing identified issues that had not been apparent in the existing process: 896 failed rows that consolidation software had marked as successful, a date setting that omitted two months of data, and tax entries that created material mismatches.",
          "The process also identified fixed-asset registers at three companies that did not agree with their own books, allowing the group to address the underlying source data.",
        ],
        comparison: [
          { area: "Trial balances", before: "Exported manually, company by company", after: "Pulled from four ERP types across 48 sets of books" },
          { area: "Intercompany transactions", before: "Identified from descriptions and matched manually", after: "AI and rules identify and match both sides; exceptions go to controllers" },
          { area: "Consolidation schedules", before: "Rebuilt in Excel each quarter and uploaded", after: "Generated and transferred to consolidation software" },
          { area: "Review and control", before: "Errors could surface late; process knowledge concentrated in individuals", after: "Controller approval, documented close steps and locked sign-offs" },
          { area: "Time to value", before: "Manual close process", after: "First parallel run five weeks after the plan; 256 automations signed off" },
        ],
        cta: {
          title: "Automate multi-entity finance across companies, countries and ERP systems.",
          subtitle: "Standardize reporting, reconcile intercompany transactions and maintain control without replacing your existing infrastructure.",
        },
        relatedArticle: { label: "A new CFO’s first 100 days", href: "/blog/new-cfo-first-100-days" },
        faq: [
          {
            question: "How did Plainflow improve financial consolidation across the group?",
            answer: "Plainflow collects data across 48 sets of books from four accounting systems, prepares supporting schedules and transfers approved outputs into the existing consolidation software. Reporting time was reduced by 70%.",
          },
          {
            question: "Which ERP and accounting systems does Plainflow support in this deployment?",
            answer: "The deployment connects to SAP Business One, Microsoft Dynamics NAV, Exact Online and Xero. Where a direct connection is not available, teams can upload Excel files. The source systems remain unchanged.",
          },
          {
            question: "How does Plainflow identify intercompany transactions?",
            answer: "Rules use account codes and group-company reference data to identify potential transactions. AI reads descriptions and suggests transaction types with confidence scores. Both sides are matched, and controllers review flagged items.",
          },
          {
            question: "Does Plainflow replace consolidation software?",
            answer: "No. Plainflow prepares and validates the supporting data and schedules, then transfers approved outputs into the group’s existing consolidation platform.",
          },
          {
            question: "How was the automated process validated?",
            answer: "The team completed three parallel runs against the manual close, with controller testing at line level. The project also reports more than 1,100 automated code tests.",
          },
        ],
      },
    },
    {
      id: "s5",
      number: "05",
      slug: "saas-month-end-close",
      industry: "SaaS · Month-end close · Finance operations",
      sector: "SaaS company",
      shortSector: "SaaS",
      shortTitle: "Month-end close, out of the inbox.",
      heading: "Turn month-end close from inbox chasing into a controlled workflow.",
      lead: "A SaaS company replaced fragmented email, messaging and spreadsheet processes with five connected finance workflows. The result: clearer ownership, more consistent reconciliations and exception-led review across month-end operations, with finance teams reviewing exceptions instead of manually processing every transaction.",
      challenge: "A three-person accounts payable team spent the first three to four working days of each month chasing inputs from eight departments, while treasury, revenue assurance and tax each ran on spreadsheets.",
      whatPlainflowDid: "Plainflow processes bank, card and finance files in their existing formats. AI suggests merchants and matches; fixed rules calculate; each workflow has a maker, reviewer and approver.",
      quote: {
        text: "My intention was to ensure that we are building a solution that genuinely reduces manual effort for AP while strengthening vendor verification and controls, rather than simply shifting the existing activities from Excel to another platform.",
        fullText: "My intention was to ensure that we are building a solution that genuinely reduces manual effort for AP while strengthening vendor verification and controls, rather than simply shifting the existing activities from Excel to another platform.",
        role: "Assistant Director, Accounting",
      },
      image: "/images/case-studies/saas.jpg",
      badge: { value: "5", label: "workflows, one platform" },
      metrics: [
        { label: "Workflows live", value: "5" },
        { label: "Actions tracked in 30 days", value: "1,915" },
        { label: "Scope to first close", value: "~5 weeks" },
      ],
      detail: {
        customerTag: "SA",
        keyResults: [
          { value: "300–400 lines", label: "of monthly card transactions no longer coded entirely by hand" },
          { value: "4–6+ hours → one run", label: "for monthly tax workings, based on client estimate" },
          { value: "1,915 actions", label: "tracked on the platform in 30 days" },
          { value: "~5 weeks", label: "from agreed scope to first close on the platform" },
        ],
        impact: [
          "Plainflow brought five finance workflows onto one platform: month-end close, company card statement coding, payment gateway reconciliation, monthly tax calculations and the daily cash report.",
          "Four workflows have been signed off and are in use, with the fifth in final review. Card statement processing now uses exception-led review instead of manually coding 300–400 lines each month. Monthly tax workings that previously required four to six hours or more across nine files now run through one guided workflow.",
          "Every workflow includes defined ownership, review and approval, with a record of changes and decisions.",
        ],
        challengeParagraphs: [
          "The finance team relied on emails, WhatsApp, bank portals and spreadsheets to manage month-end close, card transactions, payment reconciliation and treasury. A three-person accounts payable team spent the first three to four working days of each month chasing inputs from eight departments.",
          "Other finance activities were fragmented too. Treasury checked bank portals daily to build the cash position. Revenue assurance compared four reports manually to confirm customer payments against sales. Monthly tax calculations drew on nine files and took four to six hours or more.",
          "As a global SaaS business operating across around 90 countries, the company also had to manage foreign-currency receipts, bank certificates and card payments for overseas software subscriptions requiring careful tax treatment. Its move to a unified NetSuite environment was still underway, but finance needed better visibility and control immediately.",
        ],
        messyParts: [
          {
            title: "Finance data was scattered.",
            description: "Inputs came through multiple channels, while bank, card, gateway, Salesforce and NetSuite data sat in separate systems.",
          },
          {
            title: "Every transaction had exceptions.",
            description: "Inconsistent merchant names, different bank formats, foreign-currency receipts and varying tax treatments made matching and reconciliation difficult.",
          },
          {
            title: "The team needed a solution before the ERP transition.",
            description: "A small finance team was managing multiple critical workflows manually while waiting for a group-wide NetSuite setup.",
          },
        ],
        steps: [
          {
            number: "01",
            title: "Work with existing systems and messy financial data",
            description: "Plainflow processes bank statements, payment advice, card reports and finance files in their existing formats. It connects information across NetSuite, Salesforce, payment gateways and bank sources without requiring an immediate system replacement. The platform runs in the company’s own cloud environment.",
          },
          {
            number: "02",
            title: "Use AI to interpret; apply rules to calculate",
            description: "AI reads transaction descriptions, identifies potential merchants and suggests matches based on confidence. Fixed rules apply account mappings and calculate financial and tax figures. Uncertain transactions are flagged for review, while confirmed mappings can be reused in future runs.",
          },
          {
            number: "03",
            title: "Keep finance in control",
            description: "Each workflow has defined maker, reviewer and approver responsibilities. Users cannot approve their own work, changes are logged, and outputs are approved before being passed to the accounting system.",
          },
        ],
        uncovered: [
          "Early runs exposed control gaps that manual processes had missed.",
        ],
        uncoveredPoints: [
          {
            title: "Payments that didn’t reach the payment file.",
            description: "In one August run, 21 bills were mapped but only 12 reached the payment file. The workflow was changed so payment preparation follows the underlying bill.",
          },
          {
            title: "Unknown merchants hidden by default categories.",
            description: "Instead of assigning unidentified transactions to a generic expense account, Plainflow now flags them for review.",
          },
          {
            title: "Duplicate bank statements.",
            description: "Re-uploaded statements are detected automatically, preventing transactions from being processed twice.",
          },
        ],
        comparison: [
          { area: "Month-end close", before: "Inputs chased across eight departments over the first 3–4 working days", after: "Central workflow with owners, deadlines, reminders and audit trail" },
          { area: "Card statements", before: "300–400 transaction lines coded manually each month", after: "Automated categorization, with exceptions flagged for review" },
          { area: "Payment reconciliation", before: "Four reports compared manually", after: "Orders matched across three systems; exceptions reviewed by finance" },
          { area: "Monthly tax workings", before: "4–6+ hours of monthly work across nine files", after: "One guided workflow with reviewer and approver sign-off" },
          { area: "Daily cash report", before: "Bank portals checked daily; 67 categories assigned manually", after: "Cash position generated from statements; only untagged items require review" },
        ],
        cta: {
          title: "Take month-end finance out of inboxes and spreadsheets.",
          subtitle: "Automate complex workflows, capture the rules behind the numbers and keep your team in control.",
        },
        relatedArticle: { label: "The cost of a slow close", href: "/blog/cost-of-slow-month-end-close" },
        faq: [
          {
            question: "What month-end processes did Plainflow automate?",
            answer: "Five workflows: the month-end close checklist, company card statement coding, payment gateway reconciliation, monthly reverse-charge tax calculations on overseas software, and the daily cash and foreign-payment report.",
          },
          {
            question: "How much time does the platform save?",
            answer: "Card statement processing now uses exception-led review rather than manually coding 300–400 lines. Monthly tax workings moved from an estimated four to six or more hours across nine files to one guided run. The close checklist replaces manual follow-ups across departments with owners, deadlines and reminders.",
          },
          {
            question: "Does the company need to replace its accounting system?",
            answer: "No. Plainflow uses data from the existing accounting, sales, payment gateway and bank sources, and produces import files for the accounting system. Workflows can be carried forward or retired as systems change.",
          },
          {
            question: "How does Plainflow handle uncertain transactions and merchant names?",
            answer: "AI reads payment descriptions and suggests merchant identities when confidence is sufficient. Uncertain items remain flagged for human review. Once a merchant is confirmed, the mapping can be reused in subsequent runs.",
          },
          {
            question: "How are calculations and approvals controlled?",
            answer: "Fixed rules calculate amounts and tax figures. Each workflow has preparer, reviewer and approver roles, and no user can approve their own work. Changes are logged and every result requires the appropriate review.",
          },
          {
            question: "Where does the company’s data reside?",
            answer: "The platform runs in the company’s own cloud account, behind its own login, with role-based access and an audit trail.",
          },
        ],
      },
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
      role: "Fund management · Real estate fund manager",
      tag: "Featured",
      poster: "/images/case-studies/real-estate-fund.jpg",
    },
    videos: [
      {
        id: "v1",
        title: "Quarterly investor reports, traceable to source",
        role: "Fund management · Real estate fund manager",
        tag: "RE",
        poster: "/images/case-studies/real-estate-fund.jpg",
      },
      {
        id: "v2",
        title: "How a medical technology group consolidates 35 companies",
        role: "Group CEO · Medical technology group",
        tag: "MT",
        poster: "/images/case-studies/medical-technology.jpg",
      },
      {
        id: "v3",
        title: "How a media services company cut margin reporting from days to 30 minutes",
        role: "Chief Financial Officer · Media services company",
        tag: "MS",
        poster: "/images/case-studies/media-services.jpg",
      },
    ],
  },
  testimonials: {
    eyebrow: "In their words",
    title: "What finance leaders say.",
    quotes: [
      {
        quote: "The reports are now structured and consistent, and our team can focus on reviewing the results rather than rebuilding them.",
        role: "Fund management · Real estate fund manager",
        tag: "RE",
      },
      {
        quote: "The Plainflow team helped us automate financial and management reporting, reduce dependence on manual processes and strengthen our reporting controls.",
        role: "CEO’s Office, Specialty chemicals manufacturer",
        tag: "MF",
      },
      {
        quote: "The real value Plainflow has brought is the consistency and visibility to finance processes across our global offices, from country to country and client to client.",
        role: "Chief Financial Officer · Media services company",
        tag: "MS",
      },
      {
        quote: "This work with the Plainflow team gave us a stronger foundation for both speed and accuracy, aligning KPIs and providing timely visibility across divisions and countries for our IPO readiness.",
        role: "Group CEO · Medical technology group",
        tag: "MT",
      },
      {
        quote: "My intention was to ensure that we are building a solution that genuinely reduces manual effort for AP while strengthening vendor verification and controls, rather than simply shifting the existing activities from Excel to another platform.",
        role: "Assistant Director – Accounting · SaaS company",
        tag: "SA",
      },
    ],
  },
  faq: {
    eyebrow: "Frequently asked",
    title: "Straight answers.",
    subtitle:
      "If it can’t be traced, it isn’t published. That goes for our answers too.",
    moreLink: { label: "See all questions", href: "/faq" },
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
          "Customers reached their first automated workflow in five to eight weeks. How fast you get there depends on how many entities and systems you run; we map that with you on the first call.",
      },
      {
        id: "industries",
        number: "03",
        question: "Which industries does Plainflow work with?",
        answer:
          "Our published stories come from real estate, manufacturing, media services, medical technology and SaaS. The common thread isn’t the industry; it’s complexity: many entities, systems and exceptions.",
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
  },
};
