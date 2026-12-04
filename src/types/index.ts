/** A single link in the site navigation. */
export interface NavLink {
  label: string;
  href: string;
}

/**
 * A top-level navigation item. When `children` is present the item
 * renders as a dropdown on desktop and as a nested list on mobile.
 */
export interface NavItem extends NavLink {
  children?: NavLink[];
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
    watchAction: string;
    bookLabel: string;
  };
}

/** Name band ("Plain first. Then flow.") between case studies and the founder video. */
export interface NameBandContent {
  eyebrow: string;
  /** Each entry is one line on desktop; phones run them together. */
  titleLines: string[];
  description: string;
}

/** About the founder section on the homepage. */
export interface FounderAboutContent {
  eyebrow: string;
  name: { lead: string; highlight: string };
  role: string;
  bio: string;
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
  /** Dark band under the cards aimed at advisory firms. */
  partner: {
    title: string;
    description: string;
    ctaLabel: string;
  };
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
  kind: "Long-form" | "Short";
  title: string;
  titleLead: string;
  titleHighlight: string;
  titleEnd?: string;
  topic: string;
  number: string;
  desktopDriveId: string;
  mobileDriveId: string;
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
    buttonLabel: string;
    buttonHref: string;
    allQuestionsLabel: string;
    allQuestionsHref: string;
  };
  items: FaqItem[];
}

/** Content for the closing CTA section on the homepage. */
export interface ClosingCtaContent {
  eyebrow: string;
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
  shortDesc: string;
  tag: string;
  heading: string;
  messyPart: {
    label: string;
    text: string;
  };
  handlesTitle: string;
  steps: string[];
  outcome: {
    highlight: string;
    linkText: string;
    linkHref: string;
  };
  image: string;
  chip: {
    primary: string;
    secondary: string;
  };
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
    description: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    quickSolveHeading: string;
  };
  useCases: UseCaseItem[];
  pillars: {
    eyebrow: string;
    title: string;
    description: string;
    items: {
      step: string;
      title: string;
      description: string;
      highlight?: boolean;
    }[];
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

/** A single CFO guide in the library. */
export interface CfoGuideItem {
  id: string;
  number: string;
  title: string;
  description: string;
  category: string;
  format: string;
  pages: number;
  readTime: string;
  image: string;
  pdfUrl?: string;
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
  /** Meta line for library guides. Keep the {format} and {pages} placeholders. */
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
    stats: {
      guidesCount: number;
      guidesLabel: string;
      topicsCount: number;
      topicsLabel: string;
      updatedBadge: string;
    };
  };
  featured: {
    badge: string;
    title: string;
    description: string;
    edition: string;
    format: string;
    sectionsCount: string;
    coverImage: string;
    /** Line under the title in the download form, e.g. "Edition 02 · 18 pages · PDF". */
    downloadMeta: string;
    pdfUrl: string;
    primaryCta: {
      label: string;
    };
    secondaryCta: {
      label: string;
    };
  };
  library: {
    eyebrow: string;
    title: string;
    searchPlaceholder: string;
    categories: string[];
    guides: CfoGuideItem[];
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
}

export interface BlogArticleItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  image: string;
  author: BlogAuthor;
  featured?: boolean;
  artType?: "Grid" | "Bars" | "Spark" | "Fx" | "Flow" | "Ring" | "Check";
  tone?: "dark" | "light";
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
  author: BlogAuthor;
  plannedMultiple: string;
  actualMultiple: string;
  tagline: {
    lead: string;
    highlight: string;
  };
  detail?: BlogArticleDetail;
}

export interface BlogArticleFaq {
  question: string;
  answer: string;
}

export interface BlogArticleSource {
  source: string;
  date: string;
}

export interface BlogArticleSection {
  id: string;
  num: string;
  title: string;
  summary?: string;
  paragraphs: string[];
}

export interface BlogArticleDetail {
  shortAnswer: {
    question: string;
    answer: string;
  };
  keyTakeaways: string[];
  leadParagraphs: string[];
  sections: BlogArticleSection[];
  faqs: BlogArticleFaq[];
  sources: BlogArticleSource[];
  sourcesCheckedDate: string;
  tags: string[];
  authorBio: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
    publishedDate: string;
    updatedDate: string;
  };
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
    };
  };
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
    badge: string;
    articlesCount: number;
    topicsCount: number;
    mostReadTitle: string;
  };
  featured: BlogFeaturedArticle;
  categories: string[];
  articles: BlogArticleItem[];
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

export interface CaseStudyDetail {
  challengeParagraphs: string[];
  steps: CaseStudyStep[];
  outcomeStatement: string;
  before: string[];
  after: string[];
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
  company: string;
  heading: string;
  lead: string;
  challenge: string;
  whatPlainflowDid: string;
  quote: {
    text: string;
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
  filterCategories: {
    id: string;
    label: string;
  }[];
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
