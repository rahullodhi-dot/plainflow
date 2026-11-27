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
  };
  copyright: string;
  compliance: {
    code: string;
    text: string;
  };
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
  | "clock";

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
  panelBadge: string;
  controls: { play: string; pause: string; stageLabel: string };
  connect: {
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
  /** Numbers that count up, each followed by its word, e.g. 36 "entities,". */
  stats: { value: number; label: string }[];
  /** Words after the last stat, e.g. "one report". */
  statsEnding: string;
  claims: {
    icon: HeroIconKey;
    /** Optional part shown in the monospace font, e.g. "SOC2". */
    code?: string;
    text: string;
  }[];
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
    durationLabel: string;
    ariaLabel: string;
  };
  founder: {
    name: string;
    role: string;
    avatar: string;
    liveBadge: string;
    watchAction: string;
  };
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

/** Content for the case studies preview section on the homepage. */
export interface HomeCaseStudiesContent {
  eyebrow: string;
  title: {
    lead: string;
    highlight: string;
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
    featuredLabel: string;
    watchLabel: string;
    playAction: string;
    videoCountLabel: string;
    founderName: string;
    founderRole: string;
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

/** Brand band banner copy ("The name, explained"). */
export interface BrandBandContent {
  eyebrow: string;
  title: string;
  description: string;
}

/** FAQ section content on the homepage. */
export interface HomeFaqContent {
  brandBand: BrandBandContent;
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

/** A pillar card in the "Why Plainflow" strip. */
export interface WhyPlainflowPillar {
  title: string;
  description: string;
}

/** Content for the closing CTA section on the homepage. */
export interface ClosingCtaContent {
  eyebrow: string;
  title: {
    lead: string;
    badge: string;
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
  trustStatement: string;
  pillarsEyebrow: string;
  pillars: [WhyPlainflowPillar, WhyPlainflowPillar, WhyPlainflowPillar, WhyPlainflowPillar];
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

