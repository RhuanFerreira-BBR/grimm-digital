export type Locale = 'en' | 'pt-br';

export type RouteKey = 'home' | 'services' | 'work' | 'blog' | 'contact';

export type WorkCategory = 'all' | 'aem' | 'headless' | 'performance';

export interface ServiceItem {
  id: string;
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

export interface WorkCase {
  id: string;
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
      work: string;
      blog: string;
      contact: string;
    };
  };
  meta: {
    home: { title: string; description: string };
    services: { title: string; description: string };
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
    plate: {
      caption: string;
      badge: string;
      alt: string;
      noteEyebrow: string;
      noteBody: string;
    };
    closingEyebrow: string;
    closingTitle: string;
    closingCta: string;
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
    };
    emptyState: string;
    closingEyebrow: string;
    closingTitle: string;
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
    draftBadge: string;
    draftBannerTitle: string;
    tocTitle: string;
    backToBlog: string;
    previousPost: string;
    nextPost: string;
    emptyState: string;
    publishedOn: string;
    tagsLabel: string;
    closingEyebrow: string;
    closingTitle: string;
    closingCta: string;
  };
  contactPage: {
    eyebrow: string;
    locationLabel: string;
    titleStart: string;
    titleEmphasis: string;
    titleEnd: string;
    intro: string;
    directChannelsLabel: string;
    terminal: {
      command: string;
      status: string;
    };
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
    successMessage: string;
    errorGeneric: string;
    validation: {
      nameRequired: string;
      emailInvalid: string;
      projectMin: string;
    };
  };
  footer: {
    navigationTitle: string;
    contactTitle: string;
    domainsNote: string;
    location: string;
  };
}
