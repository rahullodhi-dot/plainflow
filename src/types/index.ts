/** A single link in the site navigation. */
export interface NavLink {
  /** Shorter label for the mobile menu. Falls back to `label`. */
  mobileLabel?: string;
  /** Line drawing on the featured card, for links without a photo. */
  illustration?: "consolidation" | "guide";
  label: string;
  href: string;
  /** Short line under the label in a desktop dropdown, e.g. "Watch walkthroughs and explainers". */
  description?: string;
  /** Small label above the link in the Blog menu, e.g. "Month-end close". */
  category?: string;
  /** Background photo used on the featured card in the desktop Blog mega-menu. */
  image?: string;
  /**
   * Turns the link into a column of the desktop menu: an icon and title, a few direct
   * links, then a link to the whole page. The mobile menu shows only the link itself.
   */
  column?: {
    icon: NavIconKey;
    links: NavColumnLink[];
    allLabel: string;
  };
}

/** Icon keys for the menu columns. Mapped to Lucide icons in Navigation.tsx. */
export type NavIconKey = "guides" | "talks" | "questions";

/** A direct link inside a menu column, e.g. one guide or one question. */
export interface NavColumnLink {
  label: string;
  href: string;
  /** Small red line above the label, e.g. "Explainer". */
  category?: string;
  /** Small grey line under the label, e.g. "Free · 10-page PDF". */
  note?: string;
}

/**
 * A top-level navigation item. When `children` is present the item
 * renders as a dropdown on desktop and as a nested list on mobile.
 */
export interface NavItem extends NavLink {
  children?: NavLink[];
  /**
   * Every dropdown is a wide panel across the header, so all menus look the same. The
   * first child is shown as a large featured card and the rest as a two column grid,
   * or as columns of direct links when they have a `column`.
   */
  /** Headings for the panel. */
  menuLabels?: {
    featured: string;
    featuredCta: string;
    /** Small heading above the grid. Not used when the children are columns. */
    list?: string;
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
  /** Links that open an AI assistant with a question about Plainflow already typed in. */
  askAi: FooterColumn;
  contact: {
    title: string;
    /** Visible text of the email link, e.g. "Contact us". */
    emailLabel: string;
    email: string;
    /** Postal address, one entry per line. */
    address: string[];
  };
  copyright: string;
  compliance: {
    code: string;
    text: string;
  };
  /** Company profiles shown with their icons in the "Get in touch" column. */
  social: SocialLink[];
}

/** Social networks the footer has an icon for. */
export type SocialIconKey = "linkedin" | "instagram" | "youtube";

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

/** The security strip under the hero: short claims with icons. */
export interface HeroProofContent {
  /** Short claims with an icon. Keep exactly 4: the desktop strip is a four column row. */
  claims: {
    icon: HeroIconKey;
    text: string;
  }[];
}

/** Short "What we do" block between the homepage hero and How it works. */
export interface HomeIntroContent {
  eyebrow: string;
  title: string;
  description: string;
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
    ariaLabel: string;
  };
  founder: {
    name: string;
    role: string;
    avatar: string;
    /** The founder's own page; the name and photo link there. */
    profileHref: string;
    watchAction: string;
  };
}

/** "Plain first. Then flow." band on the About page that explains the name. */
export interface NameBandContent {
  eyebrow: string;
  /** Each entry is one line on desktop; phones run them together. */
  titleLines: string[];
  /** What each half of the name means. The word is shown in bold in front of the text. */
  meanings: { word: string; text: string }[];
  /** Decorative background photo. */
  image: string;
}

/** The founder's own page (/about/naveen-agnihotri). */
export interface FounderProfileContent {
  metadata: {
    title: string;
    description: string;
  };
  homeLink: { label: string; href: string };
  eyebrow: string;
  name: { lead: string; highlight: string };
  role: string;
  /** Opening paragraph beside the portrait. */
  intro: string;
  storyTitle: string;
  /** The rest of the bio, one labelled row per chapter. */
  story: FounderStoryRow[];
  photo: { src: string; alt: string; width: number; height: number };
  credentials: string[];
}

/** One chapter of the founder's bio. */
export interface FounderStoryRow {
  label: string;
  text: string;
  /** Company names inside the text that are shown in bold. */
  companies?: string[];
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
  /** Tall picture beside the cards. It fills its frame, so the edges may be cropped. */
  image: { src: string; alt: string };
}

/** Light banner for advisory firms, just above the closing call to action on the homepage. */
export interface AdvisoryBandContent {
  title: string;
  description: string;
  ctaLabel: string;
}

/** One customer result on the homepage. Customers are never named, only their sector. */
export interface HomeResult {
  sector: string;
  value: string;
  label: string;
  description: string;
  href: string;
}

/** Three customer results on the homepage. */
export interface HomeResultsContent {
  eyebrow: string;
  title: string;
  readLabel: string;
  allLink: { label: string; href: string };
  /** Keep exactly 3: desktop shows them as one row. */
  items: [HomeResult, HomeResult, HomeResult];
}

/** The single customer quote on the homepage. */
export interface HomeQuoteContent {
  quote: string;
  role: string;
  sector: string;
  link: { label: string; href: string };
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
  /** Cover of the card. Every video has its own. */
  image: string;
  /** True when the topic, title and play icon are already part of the cover artwork. */
  titleInImage?: boolean;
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
    secondaryCta: { label: string; href: string };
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
  /** Quieter link for visitors who are not ready for a demo. */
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
    };
    /** One entry per paragraph under the headline. */
    description: string[];
    /** Intro above the use case links. `text` follows straight after the contact link. */
    quickSolve: {
      heading: string;
      contactLink: { label: string; href: string };
      text: string;
    };
  };
  /** Small label above the problem each use case solves. */
  messyPartLabel: string;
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
  /** Customer story on the same subject, linked at the end of the article. */
  relatedCaseStudy: { label: string; href: string };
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

/** One team in the "Leadership & Team" section. */
export interface AboutTeamMember {
  name: string;
  role: string;
  bio: string;
  /** Two letters shown in the red circle. */
  initials: string;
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
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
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
  articles: BlogArticleItem[];
  /** Line of links at the end of every article. */
  relatedLabel: string;
  relatedProduct: { label: string; href: string };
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
    coverImage: string;
    primaryCta: {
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

/** A short titled point in a case study list. */
export interface CaseStudyPoint {
  title: string;
  description: string;
}

export interface CaseStudyDetail {
  /** "The impact" paragraphs, the first section of the story. */
  impact: string[];
  challengeParagraphs: string[];
  /** What made the work hard, shown as a titled list under the challenge. */
  messyParts: CaseStudyPoint[];
  steps: CaseStudyStep[];
  /** "What the team uncovered" paragraphs, shown after the approach. */
  uncovered: string[];
  /** Optional titled findings listed under the uncovered paragraphs. */
  uncoveredPoints?: CaseStudyPoint[];
  /** Before and after, one row per area of the finance operation. */
  comparison: CaseStudyComparisonRow[];
  /** Closing banner on this story's page. */
  cta: { title: string; subtitle: string };
  /** Blog article linked under "Keep reading". */
  relatedArticle: { label: string; href: string };
  /** Questions about this story. Shown in place of the general case study FAQ. */
  faq: { question: string; answer: string }[];
  /** Three or four headline results, shown as ruled columns under the hero. */
  keyResults: { value: string; label: string }[];
  /** Two letters shown in the round badge beside the quote. */
  customerTag: string;
}

export interface CaseStudyItem {
  id: string;
  number: string;
  slug: string;
  industry: string;
  /** Shown in place of the customer's name. Customers are never named on the site. */
  sector: string;
  /** One or two word version of the sector, used in menus and card labels. */
  shortSector: string;
  /** One-line result used where the full heading is too long. */
  shortTitle: string;
  heading: string;
  lead: string;
  challenge: string;
  whatPlainflowDid: string;
  quote: {
    /** Short version for the overview page. */
    text: string;
    /** Complete quote for the story's own page. */
    fullText: string;
    /** Role only. Personal names are left out because they would identify the customer. */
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
  role: string;
  tag: string;
  poster: string;
  videoSrc?: string;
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
      /** Read out by screen readers in place of the animated picture. */
      label: string;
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
    };
  };
  /** Link back to the overview from a single case study page. */
  backLabel: string;
  /** Label above the headline results on a single case study page. */
  keyResultsLabel: string;
  /** Section labels for the story on a single case study page, in reading order. */
  article: {
    impact: { eyebrow: string; title: string; railLabel: string };
    quote: { railLabel: string };
    challenge: { eyebrow: string; title: string; railLabel: string; messyPartsLabel: string };
    approach: { eyebrow: string; title: string; railLabel: string; uncoveredLabel: string };
    outcome: {
      eyebrow: string;
      title: string;
      railLabel: string;
      areaLabel: string;
      beforeLabel: string;
      afterLabel: string;
    };
  };
  /** Sticky side rail on a single case study page. */
  rail: {
    title: string;
    cardTitle: string;
    cardText: string;
    founder: { name: string; role: string; href: string; image: string; ariaLabel: string };
  };
  /** The two next stories and the reading links at the end of a story. */
  related: {
    eyebrow: string;
    title: string;
    railLabel: string;
    allLabel: string;
    readingLabel: string;
    solutionsLink: { label: string; href: string };
  };
  /** FAQ heading on a single case study page. */
  detailFaqTitle: string;
  /** Eyebrow on the closing banner of a single case study page. Its line comes from the study. */
  detailCtaEyebrow: string;
  /** Labels used by the full customer story features. */
  stories: {
    eyebrow: string;
    title: string;
    linkLabel: string;
  };
  studies: CaseStudyItem[];
  voices: {
    eyebrow: string;
    title: string;
    subtitle: string;
    featured: CustomerVideoItem;
    videos: CustomerVideoItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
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

/** Cookie notice shown until the visitor accepts or declines analytics cookies. */
export interface CookieNoticeContent {
  label: string;
  text: string;
  acceptLabel: string;
  declineLabel: string;
  /** Footer button that opens the notice again. */
  settingsLabel: string;
}
