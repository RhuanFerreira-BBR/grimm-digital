export type Locale = 'en' | 'pt-br';

export type RouteKey = 'home' | 'services' | 'howWeWork' | 'work' | 'blog' | 'contact';

export type ServiceKey = 'web' | 'headless' | 'aem' | 'performance';

export type WorkKey =
  'aem-platform' | 'headless-commerce' | 'static-font-cdn' | 'trilingual-legal-portal';

export type WorkCategory = 'all' | 'aem' | 'headless' | 'web' | 'performance';

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDetailContent {
  metaTitle: string;
  metaDescription: string;
  h1Prefix?: string;
  h1Emphasis?: string;
  serviceType: string;
  chapterLabel: string;
  definition: string;
  linkLabel: string;
  heroCtaLabel: string;
  whatItIs: [string, string];
  whoItIsFor: string[];
  deliverables: string[];
  process: MethodAct[];
  relatedWorkId: WorkKey;
  faq: ServiceFaqItem[];
}

export interface ServiceItem {
  id: ServiceKey;
  roman: string;
  eyebrow: string;
  titlePrefix: string;
  titleEmphasis: string;
  titlePlain: string;
  shortDesc: string;
  fullDesc: string;
  tag: string;
  badge: string;
  subItems: [{ title: string; description: string }, { title: string; description: string }];
  detail: ServiceDetailContent;
}

export interface StackCard {
  number: string;
  title: string;
  description: string;
}

export interface MethodAct {
  act: string;
  title: string;
  description: string;
}

export interface WorkCaseDetail {
  metaTitle: string;
  metaDescription: string;
  headlineStart: string;
  headlineEmphasis: string;
  headlineEnd: string;
  context: string;
  problemFull: string;
  architectureFull: string;
  decisions: string[];
  stackFull: string;
  stackTags: string[];
  outcome: string;
  relatedServiceKey: ServiceKey;
  ctaTitleStart: string;
  ctaTitleEmphasis: string;
  ctaTitleEnd: string;
  ctaBody: string;
  ctaButton: string;
}

export interface WorkCase {
  id: WorkKey;
  category: Exclude<WorkCategory, 'all'>;
  fig: string;
  plateCaption: string;
  eyebrow: string;
  shortEyebrow: string;
  title: string;
  summary: string;
  architecture: string;
  problem: string;
  stack: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  detail: WorkCaseDetail;
}

export interface Dictionary {
  locale: Locale;
  htmlLang: string;
  ogLocale: string;
  brand: {
    name: string;
    tagline: string;
    footerSignature: string;
    skipToContent: string;
  };
  nav: {
    home: string;
    services: string;
    howWeWork: string;
    work: string;
    blog: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    mobileHeader: string;
    mobileAriaLabel: string;
    mainAriaLabel: string;
    languageSwitcherLabel: string;
    mobileChapters: {
      home: string;
      services: string;
      howWeWork: string;
      work: string;
      blog: string;
      contact: string;
    };
  };
  meta: {
    home: { title: string; description: string };
    services: { title: string; description: string };
    howWeWork: { title: string; description: string };
    work: { title: string; description: string };
    blog: { title: string; description: string };
    contact: { title: string; description: string };
  };
  home: {
    prologueEyebrow: string;
    headlineStart: string;
    headlineEmphasis: string;
    headlineEnd: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    terminal: {
      title: string;
      command: string;
      output: string;
      prompt: string;
    };
    heroPlate: {
      caption: string;
      badge: string;
      alt: string;
    };
    chapterServices: {
      eyebrow: string;
      titleStart: string;
      titleEmphasis: string;
      titleEnd: string;
      subtitle: string;
      viewAllCta: string;
    };
    chapterCraft: {
      plateCaption: string;
      plateBadge: string;
      plateAlt: string;
      aboutLabel: string;
      aboutBody: string;
      eyebrow: string;
      titleStart: string;
      titleEmphasis: string;
      titleEnd: string;
      introDropCap: string;
      stackCards: StackCard[];
    };
    chapterMethod: {
      eyebrow: string;
      titleStart: string;
      titleEmphasis: string;
      titleEnd: string;
      acts: MethodAct[];
    };
    chapterWork: {
      eyebrow: string;
      titleStart: string;
      titleEmphasis: string;
      titleEnd: string;
      subtitle: string;
      viewAllCta: string;
    };
    epilogue: {
      eyebrow: string;
      sealCaption: string;
      titleStart: string;
      titleEmphasis: string;
      titleEnd: string;
      body: string;
    };
  };
  services: ServiceItem[];
  servicesPage: {
    eyebrow: string;
    titleStart: string;
    titleEmphasis: string;
    titleEnd: string;
    intro: string;
    readChapterCta: string;
    plate: {
      caption: string;
      badge: string;
      alt: string;
      noteEyebrow: string;
      noteBody: string;
    };
    closingEyebrow: string;
    closingSealCaption: string;
    closingTitleStart: string;
    closingTitleEmphasis: string;
    closingTitleEnd: string;
    closingBody: string;
    closingCta: string;
  };
  serviceDetailPage: {
    backToServices: string;
    heroCta: string;
    whatItIsEyebrow: string;
    whatItIsTitle: string;
    whoItIsForEyebrow: string;
    whoItIsForTitle: string;
    deliverablesEyebrow: string;
    deliverablesTitle: string;
    processEyebrow: string;
    processTitle: string;
    relatedWorkEyebrow: string;
    relatedWorkTitle: string;
    relatedWorkCta: string;
    faqEyebrow: string;
    faqTitle: string;
    closingEyebrow: string;
    closingSealCaption: string;
    closingTitleStart: string;
    closingTitleEmphasis: string;
    closingTitleEnd: string;
    closingBody: string;
    closingCta: string;
  };
  howWeWorkPage: {
    eyebrow: string;
    titleStart: string;
    titleEmphasis: string;
    titleEnd: string;
    subcopy: string;
    whereWeAre: {
      eyebrow: string;
      title: string;
      body: string;
      specs: { label: string; value: string }[];
    };
    engagementModels: {
      eyebrow: string;
      title: string;
      items: { number: string; title: string; description: string }[];
    };
    howProjectRuns: {
      eyebrow: string;
      title: string;
      acts: MethodAct[];
    };
    communication: {
      eyebrow: string;
      title: string;
      items: string[];
    };
    whatWeNeed: {
      eyebrow: string;
      title: string;
      body: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      items: ServiceFaqItem[];
    };
    closing: {
      eyebrow: string;
      sealCaption: string;
      titleStart: string;
      titleEmphasis: string;
      titleEnd: string;
      body: string;
      cta: string;
    };
  };
  workCases: WorkCase[];
  workPage: {
    eyebrow: string;
    titleStart: string;
    titleEmphasis: string;
    titleEnd: string;
    intro: string;
    filterAriaLabel: string;
    filters: Record<WorkCategory, string>;
    labels: {
      problem: string;
      architecture: string;
      stack: string;
      readCaseCta: string;
      liveSiteCta: string;
    };
    detailLabels: {
      backToWork: string;
      visitLiveSite: string;
      contextEyebrow: string;
      contextTitle: string;
      problemEyebrow: string;
      problemTitle: string;
      architectureEyebrow: string;
      architectureTitle: string;
      decisionsEyebrow: string;
      decisionsTitle: string;
      stackEyebrow: string;
      stackTitle: string;
      outcomeEyebrow: string;
      outcomeTitle: string;
      relatedServiceEyebrow: string;
      relatedServiceTitle: string;
      relatedServiceCta: string;
      closingEyebrow: string;
      closingSealCaption: string;
    };
    emptyState: string;
    closingEyebrow: string;
    closingSealCaption: string;
    closingTitleStart: string;
    closingTitleEmphasis: string;
    closingTitleEnd: string;
    closingBody: string;
    closingCta: string;
  };
  blogPage: {
    eyebrow: string;
    titleStart: string;
    titleEmphasis: string;
    titleEnd: string;
    intro: string;
    readArticle: string;
    readingTimeSuffix: string;
    tocTitle: string;
    backToBlog: string;
    previousPost: string;
    nextPost: string;
    emptyState: string;
    publishedOn: string;
    tagsLabel: string;
    relatedEyebrow: string;
    relatedHeading: string;
    relatedServiceLabel: string;
    relatedWorkLabel: string;
    closingEyebrow: string;
    closingTitle: string;
    closingCta: string;
    editorialNote: {
      eyebrow: string;
      title: string;
      body: string;
      topicsEyebrow: string;
      topics: { title: string; description: string; serviceKey: ServiceKey }[];
    };
  };
  contactPage: {
    eyebrow: string;
    locationLabel: string;
    titleStart: string;
    titleEmphasis: string;
    titleEnd: string;
    intro: string;
    directChannelsLabel: string;
    whatsappLabel: string;
    terminal: {
      command: string;
      status: string;
    };
    guideEyebrow: string;
    guideTitle: string;
    guideCards: {
      number: string;
      title: string;
      body: string;
    }[];
    howWeWorkLinkLabel: string;
  };
  contactForm: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    chapterLabel: string;
    chapters: {
      web: string;
      headless: string;
      aem: string;
      performance: string;
    };
    projectLabel: string;
    projectPlaceholder: string;
    projectPlaceholderCompact: string;
    honeypotLabel: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successNextStep: string;
    backToHomeCta: string;
    errorPrefix: string;
    validation: {
      nameRequired: string;
      emailInvalid: string;
      projectMin: string;
    };
  };
  notFound: {
    eyebrow: string;
    titleStart: string;
    titleEmphasis: string;
    titleEnd: string;
    body: string;
    homeCta: string;
    servicesCta: string;
    contactCta: string;
    otherLocaleLabel: string;
  };
  footer: {
    navigationTitle: string;
    contactTitle: string;
    whatsappLabel: string;
    domainsNote: string;
    location: string;
  };
}
