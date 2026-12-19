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
    howWeWork: 'How we work',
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
      howWeWork: 'V. How we work',
      work: 'IV. Work',
      blog: 'Journal. Blog',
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
    howWeWork: {
      title: 'How We Work — Grimm',
      description:
        'Remote by design, direct by default. Learn about Grimm engagement models, four-act delivery method, timezone overlap from Porto Alegre (UTC-3), communication, and FAQ.',
    },
    work: {
      title: 'Work — Grimm',
      description:
        'Selected work by Grimm: global AEM platform, headless commerce storefront, and static font CDN. Problem, architecture, and stack with no inflated metrics.',
    },
    blog: {
      title: 'Engineering Journal & Blog — Grimm',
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
      detail: {
        metaTitle: 'Web Development & Digital Products — Grimm',
        metaDescription:
          'Bespoke React, Next.js, and TypeScript web applications and living design systems engineered in Porto Alegre for product teams worldwide.',
        serviceType: 'Web Application & Frontend Engineering',
        chapterLabel: 'CHAPTER I · SERVICE I // WEB DEVELOPMENT',
        whatItIs: [
          'We design and engineer production web applications, marketing platforms, and internal product interfaces using React, Next.js, and strict TypeScript. Rather than stitching together bloated starter kits, we structure each codebase around explicit boundaries, typed data contracts, and predictable rendering.',
          'When visual identity matters as much as engineering rigor, we pair frontend architecture with a token-driven design system so every future screen inherits consistent typography, spacing, contrast, and keyboard ergonomics by default.',
        ],
        whoItIsFor: [
          'Product teams launching a new web application or replatforming a brittle legacy frontend.',
          'Studios and brands that need editorial-grade interfaces without sacrificing maintainability or build speed.',
          'Engineering groups drowning in duplicated UI components who need a practical, documented design system.',
          'Companies seeking senior, direct hands-on engineering without layers of account management.',
        ],
        deliverables: [
          'End-to-end React / Next.js / TypeScript application with strict type checking and linting.',
          'Token-based component library and design system aligned with Figma foundations.',
          'Clean API integration layer with schema validation and resilient error handling.',
          'Automated CI checks (typecheck, lint, build) and static or edge deployment pipelines.',
          'Practical handover documentation so your team owns every line after launch.',
        ],
        process: [
          {
            act: 'ACT I',
            title: 'Scope & Audit',
            description:
              'We review product goals, existing codebases, and API contracts to cut ambiguity before building.',
          },
          {
            act: 'ACT II',
            title: 'System Blueprint',
            description:
              'We define route structure, design tokens, state boundaries, and data fetching strategy.',
          },
          {
            act: 'ACT III',
            title: 'Iterative Build',
            description:
              'We ship modular components in reviewable increments with continuous accessibility and speed checks.',
          },
          {
            act: 'ACT IV',
            title: 'Launch & Handover',
            description:
              'Production rollout, CI verification, and clear technical notes for long-term autonomy.',
          },
        ],
        relatedWorkId: 'headless-commerce',
        faq: [
          {
            question: 'Do you work with existing React codebases or only greenfield builds?',
            answer:
              'Both. We frequently step into mature repositories to untangle state management, introduce strict TypeScript incrementally, or extract a shared component system without halting feature work.',
          },
          {
            question:
              'Can you collaborate directly with our in-house designers and backend engineers?',
            answer:
              'Yes. We work directly inside your repository, Figma files, and issue tracker so decisions happen straight between design and engineering.',
          },
          {
            question: 'Do you build static exports, server-rendered apps, or both?',
            answer:
              'We match the rendering strategy to the product. Marketing sites, editorial hubs, and documentation often shine as pure static exports; transactional dashboards use server rendering or decoupled APIs where appropriate.',
          },
          {
            question: 'How do you prevent a design system from becoming shelfware?',
            answer:
              'We keep the token set lean, build components directly from real product screens rather than abstract wishlists, and wire linting and TypeScript types so correct usage is the path of least resistance.',
          },
        ],
      },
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
      detail: {
        metaTitle: 'Headless Commerce & Shopify Engineering — Grimm',
        metaDescription:
          'Decoupled Shopify Plus storefronts, Storefront GraphQL API integrations, faceted catalog search, and high-speed commerce engineering.',
        serviceType: 'Headless E-commerce & Shopify Development',
        chapterLabel: 'CHAPTER I · SERVICE II // HEADLESS COMMERCE',
        whatItIs: [
          'We architect and build Shopify storefronts—both bespoke Liquid themes and fully decoupled React/TypeScript storefronts over the Shopify Storefront GraphQL API. We separate stable editorial storytelling from volatile inventory and pricing state so product pages load fast without stale stock surprises.',
          'Unless a project truly demands custom payment infrastructure, we keep checkout anchored in native Shopify so your engineering investment goes toward discovery, merchandising clarity, catalog performance, and clean ERP integration.',
        ],
        whoItIsFor: [
          'Brands outgrowing rigid monolithic themes that limit editorial storytelling or product discovery.',
          'Retailers managing deep variant matrices, multi-currency pricing, or faceted catalog filtering.',
          'Commerce teams struggling with slow mobile collection pages caused by accumulated third-party scripts.',
          'Operations that need reliable webhook synchronization between Shopify, ERPs, and search indexes.',
        ],
        deliverables: [
          'Custom React/TypeScript headless storefront or lean custom Shopify theme.',
          'Typed Storefront GraphQL queries with selective tag-based edge caching.',
          'Webhook-driven cache invalidation and resilient cart persistence across sessions.',
          'Faceted search and accessible variant selectors engineered for keyboard and mobile.',
          'Structured integration layer for ERP inventory, catalog feeds, and merchandising metadata.',
        ],
        process: [
          {
            act: 'ACT I',
            title: 'Commerce Discovery',
            description:
              'We evaluate whether headless is genuinely justified or if a lean custom theme delivers better ROI.',
          },
          {
            act: 'ACT II',
            title: 'Catalog & Cache Design',
            description:
              'We map GraphQL fragments, caching keys, search indexing, and webhook boundaries.',
          },
          {
            act: 'ACT III',
            title: 'Storefront Forge',
            description:
              'We build product discovery, PDP flows, cart ergonomics, and native checkout handoff.',
          },
          {
            act: 'ACT IV',
            title: 'Cutover & Verification',
            description:
              'Redirect mapping, Core Web Vitals checks, and end-to-end order flow validation.',
          },
        ],
        relatedWorkId: 'headless-commerce',
        faq: [
          {
            question: 'Does every Shopify store need a headless storefront?',
            answer:
              'No. If a well-engineered custom Liquid theme covers your merchandising and editorial goals, we will tell you plainly. Headless makes sense when catalog complexity, multi-channel publishing, or custom UX outgrows theme constraints.',
          },
          {
            question: 'How do you handle checkout in a headless architecture?',
            answer:
              'We delegate checkout to Shopify native checkout via the Storefront API cart flow. That keeps PCI compliance, fraud protection, shipping rules, and accelerated wallets reliable without rebuilding them.',
          },
          {
            question: 'How do you keep inventory and prices accurate while caching at the edge?',
            answer:
              'We combine webhook-triggered selective cache invalidation with lightweight client-side hydration for volatile stock and cart state, avoiding full-site cache purges.',
          },
          {
            question: 'Can you migrate an existing store without losing search rankings?',
            answer:
              'Yes. We preserve URL structures wherever possible, build complete 301 redirect maps for changed paths, and validate structured product data and canonicals prior to launch.',
          },
        ],
      },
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
      detail: {
        metaTitle: 'Adobe Experience Manager (AEM) & Edge Delivery — Grimm',
        metaDescription:
          'AEM Cloud Service, Edge Delivery Services, multi-region block libraries, and editorial governance for enterprise web platforms.',
        serviceType: 'Adobe Experience Manager (AEM) Engineering',
        chapterLabel: 'CHAPTER I · SERVICE III // ADOBE EXPERIENCE MANAGER',
        whatItIs: [
          'We engineer and modernize Adobe Experience Manager platforms—spanning AEM as a Cloud Service, Universal Editor, and Edge Delivery Services. Our focus is turning sprawling multi-market web ecosystems into coherent, reusable block libraries that local editorial teams can publish without waiting on engineering sprints.',
          'Having worked across complex international brand hubs for global consumer brands, we design component contracts, localization blueprints, and edge delivery pipelines that keep authoring simple while delivering lean markup at the edge.',
        ],
        whoItIsFor: [
          'Enterprise digital teams managing multi-region or multilingual brand portfolios on AEM.',
          'Organizations migrating legacy AEM templates toward Edge Delivery Services and modern frontend tooling.',
          'Editorial operations slowed down by brittle, duplicated components across regional sites.',
          'Platform owners looking to enforce accessibility and Core Web Vitals across authored content.',
        ],
        deliverables: [
          'Modular, accessible AEM component and Edge Delivery block libraries.',
          'Authoring models and Universal Editor definitions designed for non-technical editors.',
          'Multi-region blueprint governance, i18n patterns, and clean content migration tooling.',
          'Lean CSS/TypeScript frontend pipelines stripped of unnecessary runtime bloat.',
          'Authoring guides and engineering documentation for regional rollout teams.',
        ],
        process: [
          {
            act: 'ACT I',
            title: 'Platform Audit',
            description:
              'We map existing templates, authoring pain points, duplicated blocks, and localization bottlenecks.',
          },
          {
            act: 'ACT II',
            title: 'Block Architecture',
            description:
              'We define a canonical set of composable blocks, design tokens, and authoring constraints.',
          },
          {
            act: 'ACT III',
            title: 'Implementation & QA',
            description:
              'We build components with strict accessibility, cross-locale testing, and edge performance budgets.',
          },
          {
            act: 'ACT IV',
            title: 'Rollout Enablement',
            description:
              'We hand over authoring documentation and support regional teams through initial launches.',
          },
        ],
        relatedWorkId: 'aem-platform',
        faq: [
          {
            question: 'Do you work with both classic AEM Cloud Service and Edge Delivery Services?',
            answer:
              'Yes. We build and maintain AEM Cloud Service component libraries as well as Edge Delivery Services blocks and hybrid Universal Editor setups.',
          },
          {
            question: 'How do you keep dozens of regional sites from drifting apart?',
            answer:
              'Through a shared core block library, strict design token boundaries, and clear authoring schemas that allow local content flexibility without forking codebases per market.',
          },
          {
            question:
              'Can you improve Core Web Vitals on an existing AEM site without a full replatform?',
            answer:
              'Often yes. Audits frequently reveal oversized clientlibs, unoptimized hero media, render-blocking third-party tags, and heavy web fonts that can be fixed incrementally.',
          },
          {
            question: 'How do you ensure authored pages stay accessible?',
            answer:
              'We bake semantic landmarks, heading hierarchy guardrails, keyboard navigation, and alt-text fields directly into the component dialogs and block code.',
          },
        ],
      },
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
      detail: {
        metaTitle: 'Web Performance & WCAG AA Accessibility Audits — Grimm',
        metaDescription:
          'Technical diagnostics and hands-on refactoring for Core Web Vitals (LCP, CLS, INP), static font delivery, and WCAG 2.2 AA accessibility compliance.',
        serviceType: 'Web Performance & Accessibility Engineering',
        chapterLabel: 'CHAPTER I · SERVICE IV // PERFORMANCE & ACCESSIBILITY',
        whatItIs: [
          'Atmosphere and visual craft should never come at the cost of legibility or speed. We run forensic performance and accessibility audits—and more importantly, we write the pull requests that actually fix what we find.',
          'From eliminating Largest Contentful Paint delays and font-driven layout shifts to fixing keyboard traps, focus management, ARIA roles, and contrast ratios, we leave production sites measurably leaner and usable by everyone.',
        ],
        whoItIsFor: [
          'Teams seeing slow mobile load times, layout shifts, or sluggish interaction latency in field data.',
          'Organizations preparing for WCAG 2.2 AA accessibility compliance across public web properties.',
          'Brand-heavy websites struggling to preserve rich typography and imagery while hitting strict speed budgets.',
          'Engineering teams that want concrete code fixes instead of a hundred-page PDF checklist.',
        ],
        deliverables: [
          'Prioritized technical audit covering Core Web Vitals (LCP, CLS, INP) and WCAG 2.2 AA.',
          'Hands-on refactoring of critical rendering path, images, self-hosted WOFF2 fonts, and JS bundles.',
          'Accessible navigation, modal focus traps, form error announcements, and verified color contrast.',
          'Regression guardrails integrated into your CI workflow and design system primitives.',
          'Clear verification report documenting every fix and how to maintain it.',
        ],
        process: [
          {
            act: 'ACT I',
            title: 'Forensic Profiling',
            description:
              'We inspect network waterfalls, main-thread traces, DOM semantics, and real keyboard/screen-reader flows.',
          },
          {
            act: 'ACT II',
            title: 'Impact Ranking',
            description: 'We separate high-leverage structural fixes from low-value micro-tweaks.',
          },
          {
            act: 'ACT III',
            title: 'Targeted Refactor',
            description:
              'We implement fixes directly in your codebase without altering brand aesthetics.',
          },
          {
            act: 'ACT IV',
            title: 'Verification & Guardrails',
            description:
              'We re-test across desktop and constrained mobile profiles and leave clear budgets in place.',
          },
        ],
        relatedWorkId: 'static-font-cdn',
        faq: [
          {
            question: 'Do you only deliver an audit report, or do you implement the fixes too?',
            answer:
              'We prefer to implement the fixes directly via pull requests alongside your team. If you only need an independent diagnostic first, we can scope that as Act I before engineering work.',
          },
          {
            question: 'Will WCAG AA accessibility force us to abandon our dark visual identity?',
            answer:
              'Not at all. High contrast, visible focus indicators, and semantic markup fit dark editorial interfaces naturally—this site itself is built to WCAG AA on a near-black ink canvas.',
          },
          {
            question: 'What tools and real-world checks do you use for accessibility?',
            answer:
              'Automated scanners catch only a fraction of real barriers. We pair automated contrast and landmark checks with manual keyboard-only traversal, zoom testing, reduced-motion checks, and screen-reader verification.',
          },
          {
            question: 'Can you optimize third-party scripts and custom web fonts?',
            answer:
              'Yes. Font delivery pipelines, script scheduling, and image sizing are among the highest-impact levers we routinely refactor.',
          },
        ],
      },
    },
  ],
  servicesPage: {
    eyebrow: 'CHAPTER I — SERVICES',
    titleStart: 'Engineering for teams that refuse the ',
    titleEmphasis: 'ordinary',
    titleEnd: '.',
    intro:
      'We work from technical discovery through production deployment. Each service below is a complete chapter—clear architecture, direct delivery.',
    readChapterCta: 'Read full chapter',
    plate: {
      caption: "FIG. 06 — THE ARCHITECT'S DESK",
      badge: 'PLATE VI',
      alt: "Woodcut engraving of a craftsman's drafting table with a brass compass, architectural ruler, bound folio, and an amber-lit iron lantern",
      noteEyebrow: 'FIELD NOTE // CLEAN SCOPE',
      noteBody:
        'We do not ship slideware or throwaway prototypes. Every architectural decision is made for long-term maintainability, verified accessibility, and calm operation under real traffic.',
    },
    closingEyebrow: 'EPILOGUE — NEXT STEP',
    closingSealCaption: 'SEAL OF AUTHORSHIP',
    closingTitleStart: 'Shall we structure your next ',
    closingTitleEmphasis: 'chapter',
    closingTitleEnd: '?',
    closingBody:
      'Share the context of your product, storefront, or platform. You speak directly with the engineers who will architect and build it.',
    closingCta: 'Start a project',
  },
  serviceDetailPage: {
    backToServices: 'All services',
    heroCta: 'Start a project',
    whatItIsEyebrow: '01 // OVERVIEW',
    whatItIsTitle: 'What this chapter covers',
    whoItIsForEyebrow: '02 // FIT',
    whoItIsForTitle: 'Who it is for',
    deliverablesEyebrow: '03 // DELIVERABLES',
    deliverablesTitle: 'What ships to production',
    processEyebrow: '04 // METHOD',
    processTitle: 'How we work in four acts',
    relatedWorkEyebrow: '05 // IN PRODUCTION',
    relatedWorkTitle: 'Related architecture excerpt',
    relatedWorkCta: 'Inspect full case study',
    faqEyebrow: '06 // QUESTIONS',
    faqTitle: 'Frequently asked questions',
    closingEyebrow: 'EPILOGUE — CONTACT',
    closingSealCaption: 'SEAL OF AUTHORSHIP',
    closingTitleStart: 'Ready to bring this to ',
    closingTitleEmphasis: 'production',
    closingTitleEnd: '?',
    closingBody:
      'Tell us about your stack, constraints, and goals. Direct conversation with engineering—no intermediaries.',
    closingCta: 'Talk to Grimm',
  },
  howWeWorkPage: {
    eyebrow: 'CHAPTER V — HOW WE WORK',
    titleStart: 'Remote by design, ',
    titleEmphasis: 'direct',
    titleEnd: ' by default.',
    subcopy:
      'Grimm is an independent software engineering studio based in Porto Alegre, Brazil. You work directly with the engineers who architect and build your project. No account layers, no handoffs into the dark.',
    whereWeAre: {
      eyebrow: '01 // LOCATION & TIMEZONE',
      title: 'Where we are',
      body: 'Porto Alegre, Brazil (UTC-3). That means full overlap with US Eastern working hours and a comfortable afternoon overlap with Europe. Daily communication in English or Portuguese, your choice.',
      specs: [
        { label: 'BASE', value: 'Porto Alegre, Brazil' },
        { label: 'TIMEZONE', value: 'UTC-3 (US Eastern & Europe overlap)' },
        { label: 'LANGUAGES', value: 'English · Portuguese' },
        { label: 'INVOICING', value: 'BRL · USD · EUR (Bank transfer / Wise)' },
      ],
    },
    engagementModels: {
      eyebrow: '02 // ENGAGEMENT',
      title: 'Engagement models',
      items: [
        {
          number: '01 // MILESTONES',
          title: 'Project-based',
          description:
            'A defined scope, architecture first, delivered in milestones. Best for new builds, migrations and redesigns.',
        },
        {
          number: '02 // ONGOING · MIN. 10H/WK',
          title: 'Dedicated capacity',
          description:
            'A weekly allocation of engineering time for ongoing product work, evolution and support. Minimum allocation of 10 hours per week.',
        },
        {
          number: '03 // DIAGNOSTIC',
          title: 'Technical audit',
          description:
            'A focused review of performance, accessibility, architecture or AEM/Shopify setup, with a prioritized action plan.',
        },
      ],
    },
    howProjectRuns: {
      eyebrow: '03 // PROCESS',
      title: 'How a project runs',
      acts: [
        {
          act: 'ACT I',
          title: 'Listen & Cut',
          description: 'We map the real bottleneck and lock an exact scope.',
        },
        {
          act: 'ACT II',
          title: 'Architecture',
          description:
            'Tokens, data flows and technical boundaries defined before the first line of code.',
        },
        {
          act: 'ACT III',
          title: 'Forge & Code',
          description:
            'Continuous implementation with weekly demos and performance/accessibility reviews.',
        },
        {
          act: 'ACT IV',
          title: 'Delivery',
          description:
            'Clean deployment, documentation, and full autonomy for your team. No lock-in.',
        },
      ],
    },
    communication: {
      eyebrow: '04 // RHYTHM',
      title: 'Communication',
      items: [
        'Async-first: written updates, recorded demos, clear tickets.',
        'Weekly live checkpoint in your timezone.',
        'Direct channel with the engineers, not a support queue.',
        'Response within one business day.',
      ],
    },
    whatWeNeed: {
      eyebrow: '05 // PARTNERSHIP',
      title: 'What we need from you',
      body: 'A decision-maker available for weekly checkpoints, access to the current platform and analytics, and honesty about deadlines. We bring the rest.',
    },
    faq: {
      eyebrow: '06 // QUESTIONS',
      title: 'FAQ',
      items: [
        {
          question: 'Do you work with clients outside Brazil?',
          answer:
            'Yes. Brazil and abroad are equally our market. We invoice in BRL, USD or EUR, by bank transfer or Wise.',
        },
        {
          question: 'Which languages do you work in?',
          answer: 'English and Portuguese, daily.',
        },
        {
          question: 'Do you sign NDAs?',
          answer: 'Yes, before any access to your systems.',
        },
        {
          question: 'Who owns the code?',
          answer: 'You do. Repository, documentation and credentials are handed over at delivery.',
        },
        {
          question: 'Can you join an existing team?',
          answer: 'Yes, as dedicated capacity embedded in your rituals and tooling.',
        },
      ],
    },
    closing: {
      eyebrow: 'EPILOGUE — CONTACT',
      sealCaption: 'SEAL OF AUTHORSHIP',
      titleStart: 'Ready to write the next ',
      titleEmphasis: 'chapter',
      titleEnd: '?',
      body: 'Share the context behind your product, store, or platform. You speak directly with the engineers who will architect and build it.',
      cta: 'Start a project',
    },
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
      stack: 'AEM Cloud Service, Edge Delivery Services, TypeScript, Web Components, GraphQL.',
      image: '/images/plates/plate-aem-armillary.webp',
      imageAlt:
        'Woodcut engraving of an armillary sphere and gothic arches symbolizing global web architecture',
      detail: {
        metaTitle: 'Global AEM Platform Case Study — Grimm',
        metaDescription:
          'How Grimm unified dozens of regional AEM properties under one reusable Edge Delivery Services block library with accessibility, performance budgets, and editorial governance.',
        headlineStart: 'One block library, ',
        headlineEmphasis: 'every',
        headlineEnd: ' market.',
        context:
          'A global consumer brand operated dozens of regional properties on Adobe Experience Manager, each with its own duplicated components, local workarounds and slow publishing cycles for local teams.',
        problemFull:
          'The same editorial patterns were rebuilt market by market. A fix in one country did not reach the others, brand consistency depended on manual review, and local editors waited on development for changes that should have been authoring tasks.',
        architectureFull:
          'We unified the properties under a single reusable block library on AEM with Edge Delivery Services: semantic, accessible blocks authored from documents, localized taxonomies, and governance rules that let local teams publish within brand guardrails without touching code.',
        decisions: [
          'Blocks as the unit of reuse, not page templates, so markets compose pages without forking components.',
          'Accessibility and performance budgets enforced per block, not audited after launch.',
          'Editorial governance designed with the content team: what is global, what is local, and who can change each.',
        ],
        stackFull:
          'AEM Cloud Service, Edge Delivery Services, TypeScript, Web Components, GraphQL.',
        stackTags: [
          'AEM Cloud Service',
          'Edge Delivery Services',
          'TypeScript',
          'Web Components',
          'GraphQL',
        ],
        outcome:
          'One library to maintain instead of dozens of variants, local teams publishing without development tickets for routine changes, and a consistent editorial experience across markets and languages.',
        relatedServiceKey: 'aem',
        ctaTitleStart: 'Running AEM across ',
        ctaTitleEmphasis: 'markets',
        ctaTitleEnd: '?',
        ctaBody:
          'Share your current AEM footprint and editorial bottlenecks. You talk directly to the engineers who architect and build block libraries.',
        ctaButton: 'Talk to Grimm',
      },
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
      stack: 'Shopify, Storefront GraphQL API, React, TypeScript, Node.js.',
      image: '/images/plates/plate-commerce-scale.webp',
      imageAlt:
        'Woodcut engraving of a merchant balance scale and precision gears symbolizing headless commerce',
      detail: {
        metaTitle: 'Headless Commerce Storefront Case Study — Grimm',
        metaDescription:
          'A decoupled Shopify Storefront API architecture built in React, TypeScript, and Node.js with taxonomy-driven faceted search and editorial campaign publishing.',
        headlineStart: 'A storefront as fast as the ',
        headlineEmphasis: 'brand',
        headlineEnd: ' is bold.',
        context:
          'A commerce operation on Shopify had outgrown its theme: extensive catalog, faceted search and complex variants squeezed into a monolithic template that fought every design decision.',
        problemFull:
          'The theme could not sustain the catalog structure or the editorial identity. Search and filtering were slow and limited, variant logic was fragile, and every campaign page required theme surgery.',
        architectureFull:
          'A decoupled storefront on the Shopify Storefront API: React and TypeScript frontend, GraphQL for catalog and cart, Node.js services for integrations, and an editorial layer that lets marketing publish campaign pages without developer involvement.',
        decisions: [
          'Storefront API as the single source of commerce truth; no duplicated product data in the frontend.',
          'Faceted search designed around the real catalog taxonomy, not generic filters.',
          'Performance budget per route, with image and font strategy decided before the first component.',
        ],
        stackFull: 'Shopify, Storefront GraphQL API, React, TypeScript, Node.js.',
        stackTags: ['Shopify', 'Storefront GraphQL API', 'React', 'TypeScript', 'Node.js'],
        outcome:
          'A storefront that carries the brand identity without theme limitations, fluid navigation across an extensive catalog, and campaign pages published by marketing instead of queued for development.',
        relatedServiceKey: 'headless',
        ctaTitleStart: 'Outgrowing your Shopify ',
        ctaTitleEmphasis: 'theme',
        ctaTitleEnd: '?',
        ctaBody:
          'Tell us about your catalog, variants, and storefront bottlenecks. We help decide where headless genuinely pays off—and build it cleanly.',
        ctaButton: 'Talk to Grimm',
      },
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
      stack: 'Edge CDN, WOFF2, immutable Cache-Control, HTTP/3.',
      image: '/images/plates/plate-fonts-compass.webp',
      imageAlt:
        'Woodcut engraving of movable printing type and a compass rose symbolizing global font distribution',
      detail: {
        metaTitle: 'Static Font CDN Case Study — Grimm',
        metaDescription:
          'A dedicated edge font CDN serving 80 WOFF2 font faces across 26 families with immutable one-year caching, subsetting, and zero layout shift.',
        headlineStart: 'Typography without the ',
        headlineEmphasis: 'layout shift',
        headlineEnd: '.',
        context:
          'Multiple brand sites loaded proprietary web fonts from origin servers, paying for it in layout shift, slow first paint and inconsistent caching across properties.',
        problemFull:
          'Heavy font files served from origin caused CLS and delayed text rendering, and every site solved it differently, so no fix ever propagated.',
        architectureFull:
          'A dedicated static font CDN: 80 font faces across 26 families, WOFF2 subsetting, served from the edge with immutable one-year cache headers and tag-pinned versions, consumed by every property from a single shared source.',
        decisions: [
          'Immutable caching with versioned URLs, so fonts are downloaded once and never revalidated.',
          'Subsetting per family and weight, shipping only the glyphs each language actually needs.',
          'One shared source for all properties, ending per-site font drift.',
        ],
        stackFull: 'Edge CDN, WOFF2, immutable Cache-Control, HTTP/3.',
        stackTags: ['Edge CDN', 'WOFF2', 'Immutable Cache-Control', 'HTTP/3'],
        outcome:
          'Fonts stop being a performance variable: no layout shift from late font swaps, faster first paint, and one place to update a family for every site at once.',
        relatedServiceKey: 'performance',
        ctaTitleStart: 'Fonts slowing your pages ',
        ctaTitleEmphasis: 'down',
        ctaTitleEnd: '?',
        ctaBody:
          'Share your current typography and Core Web Vitals challenges. We audit the rendering path and engineer a permanent fix.',
        ctaButton: 'Talk to Grimm',
      },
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
      readCaseCta: 'Read full case study',
    },
    detailLabels: {
      backToWork: 'All work',
      contextEyebrow: '01 // CONTEXT',
      contextTitle: 'Context',
      problemEyebrow: '02 // PROBLEM',
      problemTitle: 'The technical bottleneck',
      architectureEyebrow: '03 // ARCHITECTURE',
      architectureTitle: 'Architecture',
      decisionsEyebrow: '04 // TRADE-OFFS',
      decisionsTitle: 'Decisions that mattered',
      stackEyebrow: '05 // STACK',
      stackTitle: 'Stack in operation',
      outcomeEyebrow: '06 // OUTCOME',
      outcomeTitle: 'Outcome',
      relatedServiceEyebrow: '07 // RELATED DISCIPLINE',
      relatedServiceTitle: 'Explore the underlying service',
      relatedServiceCta: 'Read service chapter',
      closingEyebrow: 'EPILOGUE — CONTACT',
      closingSealCaption: 'SEAL OF AUTHORSHIP',
    },
    emptyState: 'No cases match this filter.',
    closingEyebrow: 'EPILOGUE — NEXT CHAPTER',
    closingSealCaption: 'SEAL OF AUTHORSHIP',
    closingTitleStart: 'Facing a similar engineering ',
    closingTitleEmphasis: 'challenge',
    closingTitleEnd: '?',
    closingBody:
      'Send over the technical context and constraints. We will evaluate the architecture directly with your team.',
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
    whatsappLabel: 'WhatsApp',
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
    successTitle: 'Message received.',
    successNextStep: 'We have logged your project context and reply from contato@grimmdev.com.',
    backToHomeCta: 'Back to home',
    errorPrefix: 'Could not send the form right now. Write directly to us at',
    validation: {
      nameRequired: 'Please enter your name (at least 2 characters).',
      emailInvalid: 'Please enter a valid email address.',
      projectMin: 'Please briefly describe your project (at least 10 characters).',
    },
  },
  notFound: {
    eyebrow: '404 // MISSING FOLIO',
    titleStart: 'A missing ',
    titleEmphasis: 'chapter',
    titleEnd: '.',
    body: 'The page you requested is not in this edition. Follow one of the illuminated paths below to return to the book.',
    homeCta: 'Back to Home',
    servicesCta: 'Explore Services',
    contactCta: 'Contact Grimm',
    otherLocaleLabel: 'Ler em Português (PT-BR)',
  },
  footer: {
    navigationTitle: 'CHAPTERS',
    contactTitle: 'CONTACT',
    whatsappLabel: 'WhatsApp',
    domainsNote: 'grimmdev.com · grimmdev.com.br',
    location: 'Porto Alegre, Brazil',
  },
};
