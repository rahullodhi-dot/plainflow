/** A single link in the site navigation. */
export interface NavLink {
  label: string;
  href: string;
  /** Short line under the label in a desktop dropdown, e.g. "Watch walkthroughs and explainers". */
  description?: string;
  /** Icon shown beside the label in a desktop dropdown. */
  icon?: NavIconKey;
  /** Small label above the link in the Blog menu, e.g. "Month-end close". */
  category?: string;
  /** Background photo used on the featured card in the desktop Blog mega-menu. */
  image?: string;
}

/** Icons available to dropdown links. Mapped to Lucide icons in components/layout/navIcons.ts. */
export type NavIconKey =
  | "book-open"
  | "video"
  | "help-circle"
  | "building"
  | "factory"
  | "megaphone"
  | "stethoscope"
  | "cloud";

/**
 * A top-level navigation item. When `children` is present the item
 * renders as a dropdown on desktop and as a nested list on mobile.
 */
export interface NavItem extends NavLink {
  children?: NavLink[];
  /**
   * "list" (default): a small panel under the item.
   * "featured": a wide panel across the header. The first child is shown as a large
   * featured card and the rest as a two column grid. Used by the Blog menu.
   */
  menuStyle?: "list" | "featured";
  /** Headings for the "featured" panel. */
  menuLabels?: {
    featured: string;
    featuredCta: string;
    list: string;
  };
  /** Link under the children, e.g. "View all articles". Shown on desktop and mobile. */
  allLink?: NavLink;
}

/** A column of links in the site footer. */
export interface FooterColumn {
  title: string;
  links: NavLink[];
}

/** Content for the global website footer. */
export interface FooterContent {
  tagline: string;
  description: string;
  services: FooterColumn;
  company: FooterColumn;
  contact: {
    title: string;
    ctaLabel: string;
    ctaHref: string;
    email: string;
  };
  copyright: string;
  compliance: {
    code: string;
    text: string;
  };
  /** Company profiles shown as icon links under the brand text. */
  social: SocialLink[];
}

/** Social networks the footer has an icon for. */
export type SocialIconKey = "linkedin" | "youtube";

/** A link to one of Plainflow's social profiles. */
export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconKey;
}


/*
  Hero dashboard content. Kept as plain serialisable data (icons are string keys,
  not components) so the same shape can later be returned by an API or CMS.
*/

/** Icon keys the hero knows how to draw. Mapped to real icons in the UI layer. */
export type HeroIconKey =
  | "database"
  | "spreadsheet"
  | "server"
  | "layers"
  | "bar-chart"
  | "presentation"
  | "shield-check"
  | "calendar-check"
  | "cloud"
  | "lock"
  | "trace";

/** A labelled item with an icon, used for data sources and outcomes. */
export interface HeroFlowItem {
  label: string;
  icon: HeroIconKey;
}

/** A headline figure on the dashboard, such as Revenue $24.8M. */
export interface DashboardMetric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  /** Digits after the decimal point when the value is shown. */
  decimals: number;
}

/* How it works section */

export interface HowItWorksStep {
  number: string;
  title: string;
  /** Longer text shown under the active step. */
  description: string;
  /** Short line shown under the animated panel. */
  caption: string;
}

/** One company in the consolidation example. Balances are in millions. */
export interface ConsolidationEntity {
  name: string;
  country: string;
  balance: number;
}

export interface HowItWorksContent {
  eyebrow: string;
  title: { lead: string; highlight: string; end: string };
  /** Line under the heading, before the steps. */
  subtitle: string;
  steps: [HowItWorksStep, HowItWorksStep, HowItWorksStep];
  /** Short reassurance line between the steps and the button. */
  assurance: string;
  panelBadge: string;
  controls: { play: string; pause: string; stageLabel: string };
  connect: {
    /** Keep 4: the animation draws one line per source. */
    sources: string[];
    /** {done} and {total} are replaced with live numbers. */
    progress: string;
    connectedLabel: string;
  };
  consolidate: {
    columns: { entity: string; country: string; status: string; balance: string };
    /** Labels a row moves through, in order. The last one is the finished state. */
    statuses: [string, string, string, string];
    entities: ConsolidationEntity[];
    total: { label: string; note: string; closedIn: string };
  };
  report: {
    title: string;
    period: string;
    badge: string;
    /** Figures in millions. Gross profit, expenses and net profit are worked out from these. */
    financials: { revenue: number; costOfSales: number; operatingExpenses: number };
    labels: {
      revenue: string;
      costOfSales: string;
      grossProfit: string;
      operatingExpenses: string;
      expenses: string;
      netProfit: string;
    };
    /** Bar chart heights from 0 to 1, oldest first. The last bar is highlighted. */
    chart: number[];
  };
}

/** The trust strip under the hero: counted stats first, then short claims with icons. */
export interface HeroProofContent {
  /** Short claims with an icon. Keep exactly 4: the desktop strip is a four column row. */
  claims: {
    icon: HeroIconKey;
    text: string;
  }[];
  /** One line under the claims saying who Plainflow is for. */
  audience: string;
}

export interface HeroDashboardContent {
  title: string;
  badge: string;
  /** Sidebar menu inside the laptop screen. The first item shows as active. */
  sidebar: string[];
  /** Sidebar item that highlights while a data source chip is hovered. */
  sidebarSourcesItem: string;
  metrics: DashboardMetric[];
  entities: {
    title: string;
    total: number;
    unit: string;
  };
  sources: {
    title: string;
    reconciledLabel: string;
    pendingLabel: string;
  };
  status: {
    /** Shown before any source has started reconciling. {total} is replaced. */
    waiting: string;
    /** Shown while reconciling. {done} and {total} are replaced. */
    inProgress: string;
    /** Shown once everything is reconciled. */
    complete: string;
  };
}

/** Content for the founder video section on the homepage. */
export interface FounderVideoContent {
  eyebrow: string;
  title: {
    lead: string;
    highlight: string;
    end?: string;
  };
  description: string;
  video: {
    src: string;
    poster: string;
    posterAlt: string;
    /** Title of the talk, shown under the player with a small live dot. */
    title: string;
    durationLabel: string;
    ariaLabel: string;
  };
  founder: {
    name: string;
    role: string;
    avatar: string;
    /** The founder's own page; the name and photo link there. */
    profileHref: string;
    watchAction: string;
    bookLabel: string;
  };
}

/** "Plain first. Then flow." band on the About page that explains the name. */
export interface NameBandContent {
  eyebrow: string;
  /** Each entry is one line on desktop; phones run them together. */
  titleLines: string[];
  description: string;
}

/** The founder's own page (/about/naveen-agnihotri). */
export interface FounderProfileContent {
  metadata: { title: string; description: string };
  /** Small link back to the About page above the profile. */
  backLink: { label: string; href: string };
  eyebrow: string;
  name: { lead: string; highlight: string };
  role: string;
  /** One entry per paragraph, all shown. */
  bio: string[];
  photo: { src: string; alt: string; width: number; height: number };
  /** Short credential chips, e.g. universities. */
  credentials: string[];
  ctaLabel: string;
}

/** A single case study preview item on the homepage. */
export interface HomeCaseStudyItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  quote: string;
  href: string;
  image: string;
  imageAlt: string;
  badge?: string;
  liveBadge?: boolean;
  stats?: { value: string | number; label: string }[];
  pills?: string[];
}

/** A numbered reason card in the homepage "Why Plainflow" section. */
export interface WhyPlainflowCard {
  title: string;
  description: string;
}

/** Content for the "Why Plainflow" section on the homepage. */
export interface WhyPlainflowContent {
  eyebrow: string;
  /** Heading split so the highlighted words can be coloured, e.g. lead + "one tool" + ".". */
  title: {
    lead: string;
    highlight: string;
    end: string;
  };
  description: string;
  /** Keep 4: desktop shows them as one row of four columns. */
  cards: WhyPlainflowCard[];
}

/** Dark band for advisory firms, just above the closing call to action on the homepage. */
export interface AdvisoryBandContent {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
}

/** Content for the case studies preview section on the homepage. */
export interface HomeCaseStudiesContent {
  eyebrow: string;
  /** Two lines on tablet and desktop; the highlighted word ends the second line. */
  title: {
    firstLine: string;
    secondLine: string;
    highlight: string;
    end: string;
  };
  description: string;
  /** Button shown under the description while the story cards are hidden. */
  cta: { label: string; href: string };
  /** False shows only the header and button, until clients approve their stories. */
  showStories: boolean;
  featured: HomeCaseStudyItem;
  items: [HomeCaseStudyItem, HomeCaseStudyItem];
}

/** A single FAQ item with question and answer. */
export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

/** A topic grouping on the full FAQ page. */
export interface FaqCategory {
  id: string;
  number: string;
  label: string;
  title: string;
  items: FaqItem[];
}

/** Content and labels for the full FAQ page. */
export interface FaqPageContent {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: {
      lead: string;
      highlight: string;
    };
    description: string;
    searchLabel: string;
    searchPlaceholder: string;
    questionCountLabel: string;
    matchCountLabel: string;
    matchSingular: string;
    matchPlural: string;
  };
  topicsLabel: string;
  emptyState: string;
  supportCard: {
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
  categories: FaqCategory[];
}

/** Video entry displayed in the video library. */
export interface VideoLibraryItem {
  id: string;
  kind: "Explainer" | "Quick take";
  title: string;
  titleLead: string;
  titleHighlight: string;
  titleEnd?: string;
  topic: string;
  number: string;
  desktopDriveId: string;
  mobileDriveId: string;
}

/** Link from a video to the blog article on the same topic. */
export interface VideoArticleLink {
  href: string;
  title: string;
}

/** Content and labels for the video library page. */
export interface VideosPageContent {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: {
      lead: string;
      highlight: string;
    };
    description: string;
    watchLabel: string;
    playAction: string;
    videoCountLabel: string;
    /** Featured talk thumbnail. The title and founder name are part of the image. */
    thumbnail: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
  };
  library: {
    eyebrow: string;
    title: string;
    filterLabel: string;
    allLabel: string;
    longLabel: string;
    shortLabel: string;
    longSectionTitle: string;
    longSectionCountLabel: string;
    shortSectionTitle: string;
    shortSectionCountLabel: string;
    watchCardLabel: string;
  };
  cta: {
    title: {
      lead: string;
      highlight: string;
    };
    description: string;
    backgroundImage: string;
    buttonLabel: string;
    buttonHref: string;
  };
  player: {
    closeLabel: string;
    openInDriveLabel: string;
    readArticleLabel: string;
  };
  videos: VideoLibraryItem[];
}

/** FAQ section content on the homepage. */
export interface HomeFaqContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  card: {
    title: string;
    description: string;
    buttonLabel?: string;
    buttonHref?: string;
    allQuestionsLabel: string;
    allQuestionsHref: string;
  };
  items: FaqItem[];
}

/** Content for the closing CTA section on the homepage. */
export interface ClosingCtaContent {
  /** Optional small label above the heading. Homepage Copy v2 has none. */
  eyebrow?: string;
  /** The badge word sits in a red box at the end of the heading. */
  title: {
    lead: string;
    badge: string;
    end: string;
  };
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

/** A single use case on the Solutions page. */
export interface UseCaseItem {
  id: string;
  number: string;
  title: string;
  tag: string;
  heading: string;
  description: string;
  steps: string[];
  outcome?: {
    linkText: string;
    linkHref: string;
  };
  /** Ids of other use cases on the page that belong with this one. Shown as links (good for SEO). */
  related: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

/** One interactive screen in the "See the product" showcase on /product-and-solutions. */
export interface ProductShowcaseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

/** "See the product" showcase section on the Solutions page. */
export interface ProductShowcaseContent {
  eyebrow: string;
  title: string;
  caption: string;
  items: ProductShowcaseItem[];
}

/** Content for the Solutions page. */
export interface SolutionsPageContent {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: {
      line1: string;
      line2: string;
      line3: string;
    };
    /** One entry per paragraph under the headline. */
    description: string[];
    cta: {
      label: string;
      href: string;
    };
    quickSolveHeading: string;
  };
  /** Label in front of the related use case links under each use case. */
  relatedLabel: string;
  useCases: UseCaseItem[];
  productShowcase: ProductShowcaseContent;
  /** "How Plainflow works.": three steps drawn as an animated workflow. Keep exactly 3. */
  pillars: {
    eyebrow: string;
    title: {
      lead: string;
      highlight: string;
    };
    description: string;
    understandChips: string[];
    automateRows: string[];
    controlChecks: string[];
    items: {
      /** Two digit step number, e.g. "01". */
      step: string;
      title: string;
      /** One line that says what the step is, shown in bold under the title. */
      lead: string;
      description: string;
    }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    card: {
      title: string;
      description: string;
      buttonLabel?: string;
      buttonHref?: string;
      allQuestionsLabel: string;
      allQuestionsHref: string;
    };
    items: FaqItem[];
  };
  cta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta?: {
      label: string;
      href: string;
    };
  };
}

/** A single CFO guide in the library. */
export interface CfoGuideItem {
  /** Also the anchor the hero covers scroll to. */
  id: string;
  /** Short label under the cover in the hero: who this guide is for. */
  purpose: string;
  title: string;
  description: string;
  format: string;
  pages: number;
  /** Front cover. */
  image: string;
  pdfUrl: string;
  /** Decorative photo behind the guide panel. Dark photo for odd panels, bright for even. */
  backgroundImage: string;
  /** Pages the visitor can look at before downloading. Keep 4. */
  previewPages: CfoGuidePreviewPage[];
}

/** One inside page of a guide, shown when its line in the contents list is selected. */
export interface CfoGuidePreviewPage {
  /** Page number in the PDF. */
  page: number;
  title: string;
  description: string;
  image: string;
}

/** The guide shown on the left of the download form. */
export interface CfoGuideDownload {
  title: string;
  coverImage: string;
  meta: string;
  pdfUrl: string;
}

/** A labelled input in the guide download form. */
export interface CfoFormField {
  label: string;
  placeholder: string;
}

/** Copy for the guide download form that opens from the CFO Guides page. */
export interface CfoGuideDownloadFormContent {
  eyebrow: string;
  title: {
    lead: string;
    highlight: string;
  };
  description: string;
  /** Meta line under the guide title. Keep the {format} and {pages} placeholders. */
  guideMetaTemplate: string;
  coverAlt: string;
  closeLabel: string;
  fields: {
    firstName: CfoFormField;
    lastName: CfoFormField;
    email: CfoFormField;
    company: CfoFormField;
    improve: CfoFormField & {
      options: { value: string; label: string }[];
    };
    notes: CfoFormField & {
      optionalLabel: string;
    };
  };
  requiredError: string;
  submitLabel: string;
  privacyNote: string;
  success: {
    title: string;
    /** Keep the {fileName} placeholder. */
    description: string;
    openLabel: string;
    /** Keep the {firstName} placeholder. */
    thanks: string;
  };
}

/** Content for the CFO Guides page. */
export interface CfoGuidesPageContent {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: {
      lead: string;
      highlight: string;
    };
    description: string;
  };
  guides: CfoGuideItem[];
  guideLabels: {
    previewHeading: string;
    /** Keep the {page} placeholder. */
    pageTemplate: string;
    /** Keep the {page} and {title} placeholders. */
    previewAltTemplate: string;
    /** Keep the {pages} placeholder. */
    lengthTemplate: string;
    downloadLabel: string;
  };
  downloadForm: CfoGuideDownloadFormContent;
  newsletter: {
    eyebrow: string;
    title: string;
    description: string;
    privacyNote: string;
    buttonLabel: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    card: {
      title: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
      allQuestionsLabel: string;
      allQuestionsHref: string;
    };
    items: FaqItem[];
  };
}

// -----------------------------------------------------------------------------
// Blog
// -----------------------------------------------------------------------------

export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
  initials?: string;
  /** Longer bio for the author box under each article. Authors without one get no box. */
  bio?: string;
  /** Public LinkedIn profile, shown in the author box and used in the structured data. */
  linkedInUrl?: string;
  /** The author's page on this site, if they have one. Bylines link there. */
  profileHref?: string;
}

export interface BlogArticleItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  isoDate: string;
  /** Last real content update. Leave both out until the article changes after publishing. */
  updatedDate?: string;
  updatedIsoDate?: string;
  readTime: string;
  image: string;
  author: BlogAuthor;
  featured?: boolean;
  artType?: "Grid" | "Bars" | "Spark" | "Fx" | "Flow" | "Ring" | "Check";
  tone?: "dark" | "light";
  /** The article body. An article without one is unwritten and stays hidden from the site. */
  detail?: BlogArticleDetail;
}

export interface BlogFeaturedArticle {
  slug: string;
  badge: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  title: string;
  description: string;
  /** Used when the article is shared, and on related article cards. */
  image: string;
  author: BlogAuthor;
  /** The article body. The banner's chart card uses detail.hero (label, bars and tagline). */
  detail: BlogArticleDetail;
}

export interface BlogArticleFaq {
  question: string;
  answer: string;
}

export interface BlogArticleSource {
  source: string;
  date?: string;
  href?: string;
}

/** One bar in an article chart. `percent` is the drawn length, `value` is the text beside it. */
export interface BlogChartBar {
  label: string;
  value: string;
  percent: number;
  highlight?: boolean;
}

/** One piece of an article section. A plain string is a paragraph. */
export type BlogArticleBlock =
  | string
  | { type: "list"; ordered?: boolean; items: { lead?: string; text: string }[] }
  /** The first column is the row heading. `caption` is read by screen readers. */
  | { type: "table"; caption: string; columns: string[]; rows: string[][] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | {
      type: "barChart";
      title: string;
      source: string;
      groups: { label: string; bars: BlogChartBar[] }[];
      note?: string;
    }
  | { type: "cards"; items: { tag: string; title: string; note?: string; highlight?: boolean }[] }
  | { type: "checklist"; title: string; items: string[] }
  | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string };

export interface BlogArticleSection {
  id: string;
  title: string;
  /** Short version of the title for the contents list. */
  tocLabel: string;
  blocks: BlogArticleBlock[];
}

/** Dark chart band under the article header. */
export interface BlogArticleHero {
  eyebrow: string;
  lead: string;
  highlight: string;
  bars: BlogChartBar[];
  source: string;
}

export interface BlogArticleDetail {
  heroBannerImage?: string;
  hero: BlogArticleHero;
  shortAnswer: {
    /** Leave out when the article title is already the question. */
    question?: string;
    answer: string;
  };
  /** Id of the video on the same topic in src/data/videos.ts. Links both ways. */
  relatedVideoId?: string;
  keyTakeaways: string[];
  /** Heading of the Book a demo card beside the article. */
  ctaTitle: string;
  leadParagraphs?: string[];
  sections: BlogArticleSection[];
  faqs: BlogArticleFaq[];
  sources: BlogArticleSource[];
  /** Only set this once every figure has been checked against its original source. */
  sourcesCheckedDate?: string;
  tags: string[];
}

// -----------------------------------------------------------------------------
// About
// -----------------------------------------------------------------------------

export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface AboutTeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  initials?: string;
  /** Personal page, if the member has one. The name and photo link there. */
  profileHref?: string;
}

export interface AboutPageContent {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: {
      lead: string;
      highlight: string;
    };
    description: string;
    stats: AboutStat[];
  };
  story: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    founderQuote: string;
    founder: {
      name: string;
      role: string;
      avatar: string;
      profileHref: string;
    };
  };
  /** "Plain first. Then flow." band explaining the name, after the story. */
  name: NameBandContent;
  principles: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: AboutPrinciple[];
  };
  team: {
    eyebrow: string;
    title: string;
    subtitle: string;
    members: AboutTeamMember[];
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
}


export interface BlogPageContent {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: {
      lead: string;
      highlight: string;
    };
    description: string;
  };
  featured: BlogFeaturedArticle;
  categories: string[];
  articles: BlogArticleItem[];
  /** Small heading on the video card inside articles. */
  videoCardLabel: string;
  /** "About Plainflow" box, the same under every article. */
  aboutCompany: {
    title: string;
    text: string;
  };
  guideBand: {
    eyebrow: string;
    title: string;
    description: string;
    pagesCount: number;
    coverImage: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
  newsletter: {
    eyebrow: string;
    title: string;
    description: string;
    privacyNote: string;
    buttonLabel: string;
    successMessage: string;
  };
}



/** A key metric in a case study. */
export interface CaseStudyMetric {
  label: string;
  value: string;
}

/** A single case study deep-dive item on the Case Studies page. */
export interface CaseStudyStep {
  number: string;
  title: string;
  description: string;
}

/** One row of the before and after table on a case study page. */
export interface CaseStudyComparisonRow {
  area: string;
  before: string;
  after: string;
}

export interface CaseStudyDetail {
  /** "The impact" paragraphs, the first section of the story. */
  impact: string[];
  challengeParagraphs: string[];
  /** The messy parts that made the work hard, shown as a list under the challenge. */
  messyParts: string[];
  steps: CaseStudyStep[];
  /** "What the team uncovered" paragraphs, shown after the approach. */
  uncovered: string[];
  /** Before and after, one row per area of the finance operation. */
  comparison: CaseStudyComparisonRow[];
  /** Closing banner line: how Plainflow can help a reader with the same problem. */
  helpText: string;
  /** Questions about this story. Shown in place of the general case study FAQ. */
  faq: { question: string; answer: string }[];
  outcomeStatement: string;
  /** Keep exactly 3 in each list, in matching order: the results strip pairs them up. */
  before: string[];
  after: string[];
  /** Three short oversized figures paired with `after` and `before` in the results strip. */
  outcomeStats: [string, string, string];
  videoTitle: string;
  videoPoster: string;
  videoSrc?: string;
  customerTag: string;
}

export interface CaseStudyItem {
  id: string;
  number: string;
  slug: string;
  industry: string;
  /** Shown in place of the customer's name. Customers are never named on the site. */
  sector: string;
  heading: string;
  lead: string;
  challenge: string;
  whatPlainflowDid: string;
  quote: {
    text: string;
    speaker: string;
    role: string;
  };
  image: string;
  badge: {
    value: string;
    label: string;
  };
  metrics: CaseStudyMetric[];
  detail?: CaseStudyDetail;
}

/** A customer video item in the voices section. */
export interface CustomerVideoItem {
  id: string;
  title: string;
  speaker: string;
  role: string;
  tag: string;
  poster: string;
  videoSrc?: string;
}

/** A customer quote item in the testimonials section. */
export interface CustomerQuoteItem {
  quote: string;
  speaker: string;
  role: string;
  tag: string;
}

/** Content for the Case Studies directory page. */
export interface CaseStudiesPageContent {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: {
      lead: string;
      highlight: string;
    };
    description: string;
    storyCta: {
      label: string;
      href: string;
    };
    metrics: {
      value: string;
      label: string;
    }[];
    stage: {
      command: string;
      systems: {
        name: string;
        country: string;
        x0?: string;
        y0?: string;
        x1?: string;
        y1?: string;
        delay?: string;
      }[];
      plCard: {
        title: string;
        entitiesLabel: string;
        rows: {
          label: string;
          value: string;
          percent: number;
          delay?: string;
        }[];
        footer: {
          label: string;
          value: string;
        };
      };
      chips: string[];
      videoCtaLabel: string;
      videoImages?: string[];
    };
  };
  /** Labels for the results strip under the hero of a single case study page. */
  resultsStrip: {
    eyebrow: string;
    beforeLabel: string;
  };
  /** Section labels for the story on a single case study page, in reading order. */
  article: {
    impact: { eyebrow: string; title: string };
    challenge: { eyebrow: string; title: string; messyPartsLabel: string };
    approach: { eyebrow: string; title: string };
    uncovered: { eyebrow: string; title: string };
    outcome: { eyebrow: string; title: string; areaLabel: string; beforeLabel: string; afterLabel: string };
    voices: { eyebrow: string; chipLabel: string; playLabel: string };
  };
  /** Sticky side rail on a single case study page. */
  rail: {
    title: string;
    relatedLabel: string;
    cardTitle: string;
    cardText: string;
    cardCta: string;
  };
  /** Eyebrow on the closing banner of a single case study page. Its line comes from the study. */
  detailCtaEyebrow: string;
  /** Labels used by the full customer story features. */
  stories: {
    eyebrow: string;
    title: string;
    linkLabel: string;
    numberLabel: string;
  };
  studies: CaseStudyItem[];
  voices: {
    eyebrow: string;
    title: string;
    subtitle: string;
    featured: CustomerVideoItem;
    videos: CustomerVideoItem[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    quotes: CustomerQuoteItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    card: {
      title: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
      allQuestionsLabel: string;
      allQuestionsHref: string;
    };
    items: FaqItem[];
  };
  cta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
}
