import type { Dictionary } from './types';

export const enDictionary: Dictionary = {
  locale: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  brand: {
    name: 'Grimm',
    tagline: 'Dark tales, bright code.',
    footerSignature: 'GRIMM — DARK TALES, BRIGHT CODE',
    skipToContent: 'Skip to main content',
  },
  nav: {
    home: 'Home',
    services: 'Services',
    work: 'Work',
    blog: 'Blog',
    contact: 'Contact',
    cta: 'Talk to Grimm',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mobileHeader: 'CONTENTS // GRIMM',
    mobileAriaLabel: 'Mobile navigation',
    mainAriaLabel: 'Main navigation',
    languageSwitcherLabel: 'Select language',
    mobileChapters: {
      home: 'Prologue. Home',
      services: 'I. Services',
      work: 'IV. Work',
      blog: 'V. Engineering Journal',
      contact: 'Epilogue. Contact',
    },
  },
  meta: {
    home: {
      title: 'Grimm — Dark tales, bright code',
      description:
        'Grimm is an independent software engineering studio in Porto Alegre, Brazil. We build web platforms, headless commerce, Shopify, Adobe Experience Manager (AEM), and React/TypeScript applications.',
    },
    services: {
      title: 'Services — Grimm',
      description:
        'Grimm services: React and TypeScript web engineering, headless commerce with Shopify, Adobe Experience Manager (AEM), and performance & accessibility audits.',
    },
    work: {
      title: 'Work — Grimm',
      description:
        'Selected work by Grimm: global AEM platform, headless commerce storefront, and static font CDN. Problem, architecture, and stack with no inflated metrics.',
    },
    blog: {
      title: 'Blog — Grimm',
      description:
        'Engineering notes and essays from Grimm on edge performance, static typography, headless commerce, and web architecture.',
    },
    contact: {
      title: 'Contact — Grimm',
      description:
        'Reach Grimm in Porto Alegre, Brazil. Web products, headless commerce, Shopify, Adobe Experience Manager, and performance engineering.',
    },
  },
  home: {
    prologueEyebrow: 'PROLOGUE // GRIMMDEV.COM',
    headlineStart: 'Dark tales, ',
    headlineEmphasis: 'bright',
    headlineEnd: ' code.',
    subcopy:
      'We build bespoke digital products, headless commerce, and web platforms. Old-book editorial craft, production engineering precision.',
    primaryCta: 'Start a project',
    secondaryCta: 'Read the chapters',
    terminal: {
      title: '~/grimm — zsh',
      command: 'grimm build --production',
      output: 'aem · shopify · react-ts compiled',
      prompt: 'awaiting next chapter',
    },
    heroPlate: {
      caption: 'FIG. 01 — THE TOWER IN THE FOREST',
      badge: 'PLATE I',
      alt: 'Woodcut engraving of a winding dark forest path leading to a stone tower with a single amber-lit window',
    },
    chapterServices: {
      eyebrow: 'CHAPTER I — SERVICES',
      titleStart: 'What we ',
      titleEmphasis: 'build',
      titleEnd: ' in the dark.',
      subtitle:
        'Technical disciplines laid out like the table of contents of a definitive edition.',
      viewAllCta: 'Explore all services',
    },
    chapterCraft: {
      plateCaption: 'FIG. 02 — THE KEY AND THE CANDLE',
      plateBadge: 'PLATE II',
      plateAlt:
        'Woodcut engraving of an antique iron key and a lit candle resting beside an open manuscript',
      aboutLabel: 'ABOUT GRIMM · PORTO ALEGRE, BR',
      aboutBody:
        'We are an independent software engineering studio based in Porto Alegre, Brazil. We pair systems engineering with editorial direction to build web products, headless commerce, AEM platforms, Shopify storefronts, and high-performance React and TypeScript applications.',
      eyebrow: 'CHAPTER II — CRAFT & STACK',
      titleStart: 'Do not fear the dark. Fear a ',
      titleEmphasis: 'slow',
      titleEnd: ' website.',
      introDropCap:
        'Our craft lives at the intersection of hand-set editorial discipline and modern web engineering. Every interface we ship is lean, legible, and built on tools we know down to the metal.',
      stackCards: [
        {
          number: '01 // FRONTEND',
          title: 'React & TypeScript',
          description:
            'Strictly typed interfaces, living design systems, and predictable components.',
        },
        {
          number: '02 // COMMERCE',
          title: 'Shopify & AEM',
          description:
            'Enterprise editorial architectures and headless storefronts built for scale.',
        },
        {
          number: '03 // BACKEND',
          title: 'Node.js & APIs',
          description: 'Decoupled integrations, focused services, and resilient edge layers.',
        },
        {
          number: '04 // QUALITY',
          title: 'Performance & Accessibility',
          description: 'Strict Core Web Vitals, clean semantics, and verified WCAG AA contrast.',
        },
      ],
    },
    chapterMethod: {
      eyebrow: 'CHAPTER III — METHOD',
      titleStart: 'Four acts to ',
      titleEmphasis: 'production',
      titleEnd: '.',
      acts: [
        {
          act: 'ACT I',
          title: 'Listen & Cut',
          description:
            'We uncover the real bottleneck, trim the noise, and lock down an exact scope.',
        },
        {
          act: 'ACT II',
          title: 'Architecture',
          description:
            'We define tokens, data flows, and technical boundaries before writing the first line.',
        },
        {
          act: 'ACT III',
          title: 'Forge & Code',
          description:
            'Continuous implementation with accessibility, contrast, and performance reviews.',
        },
        {
          act: 'ACT IV',
          title: 'Delivery',
          description: 'Clean deployment, clear documentation, and full autonomy for your team.',
        },
      ],
    },
    chapterWork: {
      eyebrow: 'CHAPTER IV — WORK',
      titleStart: 'Works shipped to ',
      titleEmphasis: 'production',
      titleEnd: '.',
      subtitle: 'Architecture and engineering excerpts without the vanity showcase.',
      viewAllCta: 'Inspect case architectures',
    },
    epilogue: {
      eyebrow: 'EPILOGUE — CONTACT',
      sealCaption: 'SEAL OF AUTHORSHIP',
      titleStart: 'Ready to write the next ',
      titleEmphasis: 'chapter',
      titleEnd: '?',
      body: 'Share the context behind your product, store, or platform. You speak directly with the engineers who will architect and build it.',
    },
  },
  services: [
    {
      id: 'web',
      roman: 'I.',
      eyebrow: 'SERVICE I // PRODUCT',
      titlePrefix: 'Web Engineering & ',
      titleEmphasis: 'Products',
      titlePlain: 'Web Engineering & Products',
      shortDesc:
        'High-clarity React and TypeScript applications with modular architecture and sustainable code.',
      fullDesc:
        'We build bespoke web applications with clean architecture, strict typing, and design systems that evolve without accumulating debt.',
      tag: 'REACT · TS',
      badge: 'REACT · TYPESCRIPT',
      subItems: [
        {
          title: 'Frontend Architecture',
          description:
            'Modular component design, predictable routing, and disciplined state management.',
        },
        {
          title: 'Living Design Systems',
          description:
            'Unified tokens, practical documentation, and real parity between design and code.',
        },
      ],
    },
    {
      id: 'headless',
      roman: 'II.',
      eyebrow: 'SERVICE II // COMMERCE',
      titlePrefix: 'E-commerce & ',
      titleEmphasis: 'Headless',
      titlePlain: 'E-commerce & Headless',
      shortDesc:
        'Shopify stores and decoupled storefronts engineered for speed, complex catalogs, and conversion.',
      fullDesc:
        'We architect Shopify stores and decoupled storefronts where editorial identity and checkout speed move in lockstep.',
      tag: 'SHOPIFY',
      badge: 'SHOPIFY · STOREFRONT API',
      subItems: [
        {
          title: 'Bespoke Storefronts',
          description: 'Fast interfaces free from the visual constraints of generic themes.',
        },
        {
          title: 'Integrations & Catalog',
          description: 'ERP pipelines, faceted search, and complex merchandising rules.',
        },
      ],
    },
    {
      id: 'aem',
      roman: 'III.',
      eyebrow: 'SERVICE III // ENTERPRISE',
      titlePrefix: 'Adobe Experience ',
      titleEmphasis: 'Manager',
      titlePlain: 'Adobe Experience Manager',
      shortDesc:
        'Reusable component libraries, Edge Delivery Services, and editorial governance for large portals.',
      fullDesc:
        'Implementation, evolution, and governance of AEM platforms for editorial teams at global consumer brands operating across markets and locales.',
      tag: 'AEM CLOUD',
      badge: 'AEM CLOUD · EDGE DELIVERY',
      subItems: [
        {
          title: 'Block Libraries',
          description:
            'Reusable, accessible components that editorial teams can author with confidence.',
        },
        {
          title: 'Edge Delivery Services',
          description: 'Edge-served static pages with near-instant delivery and low latency.',
        },
      ],
    },
    {
      id: 'performance',
      roman: 'IV.',
      eyebrow: 'SERVICE IV // QUALITY',
      titlePrefix: 'Performance & ',
      titleEmphasis: 'Accessibility',
      titlePlain: 'Performance & Accessibility',
      shortDesc:
        'Technical audits, Core Web Vitals tuning, and WCAG AA compliance without diluting visual identity.',
      fullDesc:
        'Deep diagnostics and targeted refactoring to remove rendering bottlenecks, tighten contrast, and guarantee full keyboard navigation.',
      tag: 'WCAG · SPEED',
      badge: 'CORE WEB VITALS · WCAG AA',
      subItems: [
        {
          title: 'Speed Audits',
          description:
            'Font delivery, image pipelines, JS bundle reduction, and field-data tuning.',
        },
        {
          title: 'WCAG AA Compliance',
          description:
            'Clean HTML semantics, screen-reader ergonomics, visible focus, and verified contrast.',
        },
      ],
    },
  ],
  servicesPage: {
    eyebrow: 'CHAPTER I — SERVICES',
    titleStart: 'Engineering for teams that refuse the ',
    titleEmphasis: 'ordinary',
    titleEnd: '.',
    intro:
      'We work from technical discovery through production deployment. Each service below is a complete chapter—clear architecture, direct delivery.',
    plate: {
      caption: "FIG. 06 — THE ARCHITECT'S DESK",
      badge: 'PLATE VI',
      alt: "Woodcut engraving of a craftsman's drafting table with a brass compass, architectural ruler, bound folio, and an amber-lit iron lantern",
      noteEyebrow: 'FIELD NOTE // CLEAN SCOPE',
      noteBody:
        'We do not ship slideware or throwaway prototypes. Every architectural decision is made for long-term maintainability, verified accessibility, and calm operation under real traffic.',
    },
    closingEyebrow: 'NEXT STEP',
    closingTitle: 'Shall we structure your project?',
    closingCta: 'Start a project',
  },
  workCases: [
    {
      id: 'aem-platform',
      category: 'aem',
      fig: 'FIG. 03',
      plateCaption: 'PLATE III — GLOBAL PLATFORM',
      eyebrow: 'AEM · EDGE DELIVERY · GOVERNANCE',
      shortEyebrow: 'AEM · EDGE DELIVERY',
      title: 'Global AEM Platform',
      summary:
        'Multi-region architecture, editorial block library, and continuous publishing at international scale.',
      architecture:
        'We unified dozens of regional web properties for global consumer brands under a single library of editorial blocks on Adobe Experience Manager with Edge Delivery Services and automated edge publishing.',
      problem: 'Duplicated codebases across markets and slow publishing cycles for regional teams.',
      stack: 'AEM Cloud Service, Edge Delivery, TypeScript, and Web Components.',
      image: '/images/plates/plate-aem-armillary.webp',
      imageAlt:
        'Woodcut engraving of an armillary sphere and gothic arches symbolizing global web architecture',
    },
    {
      id: 'headless-commerce',
      category: 'headless',
      fig: 'FIG. 04',
      plateCaption: 'PLATE IV — HEADLESS COMMERCE',
      eyebrow: 'SHOPIFY · REACT · HEADLESS',
      shortEyebrow: 'SHOPIFY · HEADLESS',
      title: 'Headless Commerce Storefront',
      summary:
        'Decoupled storefront with complex catalog logic, instant React search, and high-availability checkout.',
      architecture:
        'Decoupled storefront built over the Shopify Storefront GraphQL API with a React and TypeScript interface, selective collection caching, and asynchronous ERP catalog synchronization.',
      problem:
        'A rigid monolithic theme unable to support faceted search and multi-dimensional product variants.',
      stack: 'Shopify Plus, Storefront GraphQL, React, TypeScript, and Node.js.',
      image: '/images/plates/plate-commerce-scale.webp',
      imageAlt:
        'Woodcut engraving of a merchant balance scale and precision gears symbolizing headless commerce',
    },
    {
      id: 'static-font-cdn',
      category: 'performance',
      fig: 'FIG. 05',
      plateCaption: 'PLATE V — FONT CDN',
      eyebrow: 'EDGE · PERFORMANCE · TYPOGRAPHY',
      shortEyebrow: 'EDGE · PERFORMANCE',
      title: 'Static Font CDN',
      summary:
        'Global delivery of proprietary typographic assets with immutable caching, WOFF2 compression, and minimal latency.',
      architecture:
        'Dedicated edge infrastructure serving proprietary typefaces with hash-versioned immutable caching, unicode-range WOFF2 subsetting, and metric-adjusted fallbacks with zero render blocking.',
      problem:
        'Layout shift (CLS) and delayed first paint caused by heavy font files served from origin.',
      stack: 'Edge CDN, WOFF2, immutable Cache-Control, and HTTP/3.',
      image: '/images/plates/plate-fonts-compass.webp',
      imageAlt:
        'Woodcut engraving of movable printing type and a compass rose symbolizing global font distribution',
    },
  ],
  workPage: {
    eyebrow: 'CHAPTER IV — WORK',
    titleStart: 'Works shipped to ',
    titleEmphasis: 'production',
    titleEnd: '.',
    intro:
      'Each case is told through the technical problem, the chosen architecture, and the stack in operation. No client names, no inflated metrics.',
    filterAriaLabel: 'Filter work by discipline',
    filters: {
      all: 'All',
      aem: 'AEM',
      headless: 'Headless',
      performance: 'Performance',
    },
    labels: {
      problem: 'PROBLEM',
      architecture: 'ARCHITECTURE',
      stack: 'STACK',
    },
    emptyState: 'No cases match this filter.',
    closingEyebrow: 'NEXT CHAPTER',
    closingTitle: 'Facing a similar engineering challenge?',
    closingCta: 'Discuss a project',
  },
  blogPage: {
    eyebrow: 'CHAPTER V — ENGINEERING JOURNAL',
    titleStart: 'Engineering notes by ',
    titleEmphasis: 'candlelight',
    titleEnd: '.',
    intro:
      'Technical essays on web architecture, edge performance, static typography, and headless commerce systems in production.',
    readArticle: 'Read chapter',
    readingTimeSuffix: 'min read',
    draftBadge: 'SAMPLE DRAFT',
    draftBannerTitle: 'Sample draft post — replace before launch',
    tocTitle: 'IN THIS CHAPTER',
    backToBlog: 'Back to blog',
    previousPost: 'Previous chapter',
    nextPost: 'Next chapter',
    emptyState: 'No articles published in this language yet.',
    publishedOn: 'Published on',
    tagsLabel: 'Topics',
    closingEyebrow: 'NEXT STEP',
    closingTitle: 'Want to apply these patterns to your product?',
    closingCta: 'Talk to Grimm',
  },
  contactPage: {
    eyebrow: 'EPILOGUE — CONTACT',
    locationLabel: 'PORTO ALEGRE · BRAZIL',
    titleStart: 'Tell your ',
    titleEmphasis: 'story',
    titleEnd: '.',
    intro:
      'We partner directly with product and engineering teams. Share your project context and speak straight to the people building it.',
    directChannelsLabel: 'DIRECT CHANNELS',
    terminal: {
      command: 'grimm init --contact',
      status: 'channel open',
    },
  },
  contactForm: {
    nameLabel: 'Your name',
    namePlaceholder: 'How should we address you',
    emailLabel: 'Email',
    emailPlaceholder: 'you@company.com',
    chapterLabel: 'Chapter of interest',
    chapters: {
      web: 'Web Engineering & Products (React / TS)',
      headless: 'E-commerce & Headless Commerce (Shopify)',
      aem: 'Adobe Experience Manager (AEM)',
      performance: 'Performance & Accessibility',
    },
    projectLabel: 'About the project',
    projectPlaceholder: 'Context, current stack, and what needs to ship',
    projectPlaceholderCompact: 'Current stack, scope, or main challenge',
    honeypotLabel: 'Leave this field empty',
    submitLabel: 'Tell your story',
    submittingLabel: 'Sending...',
    successMessage: 'Message sent. We have received your project context.',
    errorGeneric:
      'Could not send the form right now. You can write directly to contato@grimmdev.com.',
    validation: {
      nameRequired: 'Please enter your name (at least 2 characters).',
      emailInvalid: 'Please enter a valid email address.',
      projectMin: 'Please briefly describe your project (at least 10 characters).',
    },
  },
  footer: {
    navigationTitle: 'CHAPTERS',
    contactTitle: 'CONTACT',
    domainsNote: 'grimmdev.com · grimmdev.com.br',
    location: 'Porto Alegre, Brazil',
  },
};
