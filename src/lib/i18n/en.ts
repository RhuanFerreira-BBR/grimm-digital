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
      title: 'Grimm — AEM, Headless Commerce & Web Engineering Studio',
      description:
        'Independent software studio in Porto Alegre, Brazil. AEM Edge Delivery, Shopify headless commerce, React/TypeScript products, and web performance engineering.',
    },
    services: {
      title: 'Services — AEM, Headless Commerce & Web Engineering | Grimm',
      description:
        'AEM Edge Delivery Services, Shopify headless storefront development, React and Next.js engineering, and Core Web Vitals & WCAG 2.2 AA accessibility audits.',
    },
    howWeWork: {
      title: 'How We Work — Remote Studio in Brazil (UTC-3) | Grimm',
      description:
        'Hire remote AEM developers and nearshore frontend developers in Porto Alegre, Brazil (UTC-3). Full US Eastern overlap, direct engineering, clear milestones.',
    },
    work: {
      title: 'Case Studies — AEM, Headless Commerce & Web | Grimm',
      description:
        'Selected work by Grimm: global AEM platform, headless commerce storefront, static font CDN, and trilingual editorial web portal. Problem, architecture, and real stack.',
    },
    blog: {
      title: 'Engineering Journal & Blog — Grimm',
      description:
        'Engineering notes and essays from Grimm on edge performance, static typography, headless commerce, and web architecture.',
    },
    contact: {
      title: 'Contact — Start an Engineering Project | Grimm',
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
      alt: 'Woodcut engraving of a winding forest path leading to a stone tower with an amber-lit window for the Grimm studio',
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
        'Woodcut engraving of an iron key and lit candle beside an open manuscript representing editorial web engineering',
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
        metaTitle: 'React & TypeScript Web Development Studio | Grimm',
        metaDescription:
          'Custom React, TypeScript, and Next.js development, bilingual website development, and living design systems engineered in Brazil for product teams globally.',
        serviceType: 'Web Application & Frontend Engineering',
        chapterLabel: 'CHAPTER I · SERVICE I // WEB DEVELOPMENT',
        definition:
          'Modern web engineering with React, TypeScript, and Next.js separates interface components, typed data contracts, and rendering strategy—whether static export or server-rendered—so web applications and bilingual institutional sites remain predictable to maintain as teams and requirements grow.',
        linkLabel: 'Explore React & TypeScript web development',
        heroCtaLabel: 'Discuss React & Next.js development',
        whatItIs: [
          'We design and engineer production web applications, bilingual websites, and internal product interfaces using React, Next.js, and strict TypeScript. Rather than stitching together bloated starter kits, we structure each codebase around explicit boundaries, typed data contracts, and predictable rendering.',
          'When visual identity matters as much as engineering rigor, we pair frontend architecture with a token-driven design system so every future screen inherits consistent typography, spacing, contrast, and keyboard ergonomics by default.',
        ],
        whoItIsFor: [
          'Product teams launching a new web application or replatforming a brittle legacy frontend.',
          'Studios and brands that need editorial-grade or bilingual websites without sacrificing maintainability or build speed.',
          'Engineering groups drowning in duplicated UI components who need a practical, documented design system.',
          'Companies seeking senior, direct hands-on engineering without layers of account management.',
        ],
        deliverables: [
          'End-to-end React / Next.js / TypeScript application with strict type checking and linting.',
          'Token-based component library and design system aligned with Figma foundations.',
          'Bilingual or multilingual routing with clean canonicals, hreflang, and localized metadata.',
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
        relatedWorkId: 'trilingual-legal-portal',
        faq: [
          {
            question:
              'Static Next.js export vs. server-rendered React app — how do you choose between them?',
            answer:
              'Static export fits editorial hubs, bilingual institutional sites, and documentation where content changes on deploy and edge caching eliminates server overhead. Server-rendered or API-backed React fits authenticated dashboards, personalized views, and transactional workflows. We choose the simplest rendering mode that fits your real traffic and update cadence.',
          },
          {
            question:
              'When does custom React and TypeScript development make sense over a page builder or generic template?',
            answer:
              'Custom engineering makes sense when your product requires bespoke interactive flows, bilingual SEO structure, strict Core Web Vitals, a reusable design system, or long-term ownership inside Git. If a lightweight off-the-shelf tool is enough for your current stage, we say so up front.',
          },
          {
            question:
              'How does a web development engagement run from kickoff to production handover?',
            answer:
              'Every project follows four acts: Act I locks scope and API contracts; Act II establishes route architecture, design tokens, and rendering boundaries; Act III delivers reviewable increments with weekly demos and accessibility checks; Act IV handles deployment, CI guardrails, and full repository handover.',
          },
          {
            question:
              'What are the main scope and cost drivers in a React and Next.js web project?',
            answer:
              'Investment is shaped by the number of distinct templates and interactive states, bilingual or multilingual content architecture, external API or CMS integrations, design system depth, and whether we start from finalized Figma files or co-design components as we build.',
          },
          {
            question: 'How do we start a new build or bring Grimm into an existing React codebase?',
            answer:
              'Send your product context, current stack, and target goals through our contact page or contato@grimmdev.com. We review the repository or brief directly with you—no account layers—and propose either a milestone-scoped project or dedicated weekly capacity.',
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
        metaTitle: 'Headless Commerce Development — Shopify Storefronts | Grimm',
        metaDescription:
          'Shopify headless storefront development built on the Shopify Storefront API. Fast React catalogs, faceted search, and reliable native checkout for brands.',
        h1Prefix: 'Shopify & ',
        h1Emphasis: 'Headless Commerce',
        serviceType: 'Headless E-commerce & Shopify Development',
        chapterLabel: 'CHAPTER I · SERVICE II // HEADLESS COMMERCE',
        definition:
          'Headless commerce separates the customer-facing storefront from the underlying commerce engine, connecting them through APIs such as the Shopify Storefront API. This architecture gives teams full control over frontend performance, catalog discovery, and editorial layout while keeping inventory, pricing, and checkout anchored in the commerce backend.',
        linkLabel: 'Explore Shopify headless commerce development',
        heroCtaLabel: 'Discuss Shopify headless commerce',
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
            question:
              'Custom Shopify theme vs. headless storefront — when does headless actually make sense?',
            answer:
              'A well-built Shopify Liquid theme is faster to maintain and carries fewer moving parts for straightforward catalogs. Headless Shopify makes sense when multi-dimensional variants, instant faceted search, multi-channel publishing, or custom editorial layouts outgrow theme constraints. If a lean Liquid theme is the better fit, we recommend it honestly.',
          },
          {
            question:
              'What does Shopify Storefront API development cover, and how do you handle checkout?',
            answer:
              'We build the React and TypeScript presentation layer over typed Storefront GraphQL queries, selective edge caching, and webhook invalidation for stock and price accuracy. Checkout stays anchored in native Shopify checkout so PCI compliance, fraud rules, shipping logic, and wallets remain rock-solid.',
          },
          {
            question:
              'How does a headless migration run without hurting search rankings or live sales?',
            answer:
              'We preserve existing URL structures wherever possible, author complete 301 redirect maps for any changed paths, validate canonicals and structured product markup before launch, and test cart and checkout flows end-to-end prior to DNS cutover.',
          },
          {
            question: 'What drives the scope and cost of a Shopify headless storefront project?',
            answer:
              'Main drivers include catalog and variant complexity, faceted search indexing, ERP or third-party app replacements, editorial CMS integration for campaign pages, multi-currency or multi-language needs, and migration complexity from your current store.',
          },
          {
            question:
              'How do we start if we are not yet sure whether headless is right for our store?',
            answer:
              'Reach out via our contact form or contato@grimmdev.com with your store URL, catalog structure, and current bottlenecks. We start with an honest architectural assessment in Act I before committing to a full storefront build.',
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
        metaTitle: 'AEM Development Services — Adobe Experience Manager | Grimm',
        metaDescription:
          'AEM Edge Delivery Services development, AEM as a Cloud Service migration, and multi-site governance. Hire senior AEM frontend developers remotely worldwide.',
        h1Prefix: 'Adobe Experience Manager ',
        h1Emphasis: 'Development',
        serviceType: 'Adobe Experience Manager (AEM) Engineering',
        chapterLabel: 'CHAPTER I · SERVICE III // ADOBE EXPERIENCE MANAGER',
        definition:
          "Adobe Experience Manager (AEM) is Adobe's enterprise content platform for multi-site and multilingual web properties; Edge Delivery Services is its document-based, edge-served delivery layer. Together they allow global editorial teams to publish structured pages quickly while serving lean, cacheable HTML at the edge.",
        linkLabel: 'Explore AEM development services',
        heroCtaLabel: 'Discuss AEM development',
        whatItIs: [
          'We engineer and modernize Adobe Experience Manager platforms—spanning AEM as a Cloud Service migrations, Universal Editor, and AEM Edge Delivery Services development. Our focus is turning sprawling multi-market web ecosystems into coherent, reusable block libraries that local editorial teams can publish without waiting on engineering sprints.',
          'Having worked across complex international brand hubs for global consumer brands, we design component contracts, multi-site governance rules, localization blueprints, and edge delivery pipelines that keep authoring simple while delivering lean markup at the edge.',
        ],
        whoItIsFor: [
          'Enterprise digital teams managing multi-region or multilingual brand portfolios on AEM.',
          'Organizations planning an AEM as a Cloud Service migration or adopting Edge Delivery Services.',
          'Editorial operations slowed down by brittle, duplicated components across regional sites.',
          'Engineering leaders looking to hire senior AEM frontend developers with multi-site governance experience.',
        ],
        deliverables: [
          'Modular, accessible AEM component and Edge Delivery block libraries.',
          'Authoring models and Universal Editor definitions designed for non-technical editors.',
          'Multi-site governance, blueprint conventions, i18n patterns, and clean content migration tooling.',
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
            question:
              'Classic AEM as a Cloud Service vs. Edge Delivery Services — when does each make sense?',
            answer:
              'Classic AEM as a Cloud Service fits complex authoring workflows, deep DAM integrations, and heavy server-side personalization where teams already rely on AEM Sites dialogs. Edge Delivery Services shines for high-traffic editorial hubs and multi-market brand sites that prioritize Core Web Vitals, document-based or Universal Editor authoring, and lean frontend code. Hybrid setups often bridge both during a phased migration.',
          },
          {
            question:
              'When does unifying regional sites under a shared AEM block library make sense?',
            answer:
              'It pays off as soon as regional markets start forking components or queuing engineering tickets for routine layout updates. A canonical block library with multi-site governance lets global teams enforce accessibility and brand tokens while local editors publish independently across locales.',
          },
          {
            question: 'How does an AEM Edge Delivery development or migration engagement run?',
            answer:
              'We begin with a platform audit of existing templates, authoring bottlenecks, and duplicated blocks (Act I), design the composable block contracts and token boundaries (Act II), build and test each block against accessibility and speed budgets (Act III), and document authoring workflows to support regional rollout (Act IV).',
          },
          {
            question: 'What drives the scope and cost of an AEM development or migration project?',
            answer:
              'Scope depends on the number of distinct blocks and authoring models, how many regional sites and locales share the blueprint, legacy clientlib debt, content migration complexity, and external integrations such as DAM, analytics, or commerce APIs.',
          },
          {
            question:
              'How do we start—and can we hire Grimm as remote AEM frontend developers embedded in our team?',
            answer:
              'Yes. Send your AEM setup, roadmap, and current bottlenecks via our contact page or contato@grimmdev.com. We work either as a milestone-scoped delivery partner or as dedicated remote AEM frontend capacity operating from Brazil (UTC-3) with full US Eastern overlap.',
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
        metaTitle: 'Core Web Vitals & Accessibility Optimization | Grimm',
        metaDescription:
          'Website performance audits and WCAG accessibility audits with hands-on code fixes. Optimize LCP, CLS, INP, and WCAG 2.2 AA without diluting visual identity.',
        serviceType: 'Web Performance & Accessibility Engineering',
        chapterLabel: 'CHAPTER I · SERVICE IV // PERFORMANCE & ACCESSIBILITY',
        definition:
          'Web performance optimization diagnoses and fixes real-user bottlenecks across Core Web Vitals—Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), and Interaction to Next Paint (INP). Web accessibility engineering ensures websites meet WCAG 2.2 AA standards for keyboard navigation, semantic HTML, screen-reader support, and readable contrast.',
        linkLabel: 'Explore Core Web Vitals & WCAG optimization',
        heroCtaLabel: 'Request a performance & WCAG audit',
        whatItIs: [
          'Atmosphere and visual craft should never come at the cost of legibility or speed. We run forensic website performance audits and WCAG accessibility audits—and more importantly, we write the pull requests that actually fix what we find.',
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
            question:
              'Targeted performance and accessibility audit vs. full rebuild — how do you decide which makes sense?',
            answer:
              'Most slow or inaccessible sites do not need a rewrite. Targeted refactoring makes sense when the underlying stack is sound and bottlenecks live in font loading, unoptimized hero media, render-blocking scripts, or component semantics. A rebuild only makes sense when a legacy template system prevents fixing structural rendering and DOM barriers cleanly.',
          },
          {
            question:
              'What does a website performance and WCAG accessibility audit cover—and do you ship the fixes?',
            answer:
              'We pair network waterfall and main-thread profiling for LCP, CLS, and INP with manual keyboard traversal, zoom, contrast, and screen-reader checks against WCAG 2.2 AA. We prefer to implement the remediation directly via pull requests, or scope the diagnostic first as Act I if your internal team will execute.',
          },
          {
            question:
              'How does optimization run without breaking our visual identity or active releases?',
            answer:
              'We work in small, reviewable pull requests grouped by impact—starting with fonts, media pipelines, script scheduling, and shared UI primitives. High contrast, visible focus states, and semantic HTML reinforce dark or editorial brand systems rather than flattening them.',
          },
          {
            question:
              'What determines the scope and cost of a Core Web Vitals and WCAG engagement?',
            answer:
              'Scope depends on the number of unique page templates and interactive widgets, whether third-party tags or legacy CMS constraints are involved, the depth of accessibility remediation needed, and whether you want a standalone diagnostic or end-to-end engineering fixes.',
          },
          {
            question: 'What do you need from us to start an audit?',
            answer:
              'Share your production URLs, key user journeys, and (if available) Search Console or field CrUX data through our contact page or contato@grimmdev.com. Repository access is only needed once we move into code-level inspection and pull requests.',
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
      alt: 'Woodcut engraving of a drafting desk with brass compass, ruler, bound folio, and lit iron lantern for web architecture',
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
        'Woodcut engraving of an armillary sphere framed by stone arches representing multi-region AEM Edge Delivery architecture',
      detail: {
        metaTitle: 'Global AEM Platform Case Study — Grimm',
        metaDescription:
          'How Grimm unified regional AEM properties under one Edge Delivery Services block library with accessibility, performance budgets, and governance.',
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
        'Woodcut engraving of a merchant balance scale and precision gears, illustrating headless commerce architecture over the Shopify Storefront API',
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
        'Woodcut engraving of movable printing type and a compass rose, illustrating global static WOFF2 font CDN delivery and Core Web Vitals optimization',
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
    {
      id: 'trilingual-legal-portal',
      category: 'web',
      fig: 'FIG. 06',
      plateCaption: 'PLATE VI — TRILINGUAL PORTAL',
      eyebrow: 'ASTRO · TRILINGUAL I18N · SEO & GEO',
      shortEyebrow: 'WEB · ASTRO · I18N',
      title: 'Trilingual Legal Portal',
      summary:
        'Editorial legal portal for Mateus Szczepanski in Portuguese, English, and Russian—48 static routes, Latin and Cyrillic typography, and interactive matter triage.',
      architecture:
        'Static Astro and Tailwind CSS architecture with zero framework hydration overhead, bidirectional hreflang across 48 localized routes (PT-BR, EN, RU), self-hosted WOFF2 Latin/Cyrillic typography, JSON-LD @graph structured data, and an OAB-compliant initial triage router.',
      problem:
        'Serving foreign nationals, remote professionals, and binational clients across three languages and two scripts without CMS bloat or compliance friction.',
      stack: 'Astro, Tailwind CSS, TypeScript, Self-hosted WOFF2, JSON-LD @graph, Cloudflare.',
      image: '/images/plates/plate-legal-codex.webp',
      imageAlt:
        'Woodcut engraving of an open folio codex beneath a classical balance scale and meridian rings, illustrating a trilingual legal web portal across Latin and Cyrillic scripts',
      liveUrl: 'https://mateusszczepanski.com.br/',
      detail: {
        metaTitle: 'Trilingual Legal Portal Case Study (Mateus Szczepanski) — Grimm',
        metaDescription:
          'How Grimm engineered a 48-route trilingual (PT-BR, EN, RU) static Astro web portal for attorney Mateus Szczepanski with Latin/Cyrillic typography, interactive triage, and structured SEO/GEO.',
        headlineStart: 'Three languages, two scripts, ',
        headlineEmphasis: 'zero',
        headlineEnd: ' bloat.',
        context:
          'Independent legal counsel Mateus Szczepanski (OAB/RS 117.903, Porto Alegre) advises foreign nationals, remote professionals, binational families, and entrepreneurs in Brazil and abroad—requiring an authoritative web presence across Portuguese, English, and Russian under strict OAB Provimento 205/2021 ethics guidelines.',
        problemFull:
          'Cross-border legal inquiries arrive in Portuguese, English, and Russian, spanning six distinct practice areas from immigration to real estate and remote work. Generic agency themes either break Cyrillic typography, duplicate unaligned translations across URLs, ship heavy client-side JavaScript, or rely on aggressive marketing patterns incompatible with Brazilian bar regulations.',
        architectureFull:
          'We built a fully static Astro and Tailwind CSS portal generating 48 localized routes (16 distinct pages across PT-BR, EN, and RU) with zero client-side framework hydration. An interactive vanilla-JS Initial Triage Router lets visitors select their legal track and jump straight into contextual scope pages or pre-filled direct intake without backend forms or tracking bloat.',
        decisions: [
          'Static Astro output with zero framework islands and minimal vanilla JS for the hero triage router and native <details> FAQ accordions.',
          'Self-hosted WOFF2 type system (Brygada 1918, Golos Text, JetBrains Mono) chosen specifically for clean Latin and Cyrillic rendering with zero font-loading flicker.',
          'Complete international SEO and GEO foundation: canonical + bidirectional hreflang (pt-BR, en, ru, x-default), localized slugs and OG cards, XSLT-styled sitemap.xml, JSON-LD @graph (WebSite, Attorney, LegalService with Cyrillic alternateName), and explicit AI crawler rules in robots.txt.',
          'UX and copy designed around OAB Provimento 205/2021 compliance—informative legal guides, a structured glossary, and factual scope triage instead of promotional claims.',
        ],
        stackFull:
          'Astro (static build), Tailwind CSS, Vanilla TypeScript/JS, Self-hosted WOFF2 (Latin + Cyrillic), WebP assets, JSON-LD @graph, Cloudflare Edge & Web Analytics.',
        stackTags: [
          'Astro',
          'Tailwind CSS',
          'Trilingual i18n (PT/EN/RU)',
          'Self-hosted WOFF2',
          'JSON-LD & GEO',
          'Cloudflare',
        ],
        outcome:
          'A live, verifiable production portal at mateusszczepanski.com.br with instant static delivery, crisp editorial hierarchy across Latin and Cyrillic scripts, full search and AI-engine discoverability across 48 localized URLs, and a structured triage flow aligned with legal ethics.',
        relatedServiceKey: 'web',
        ctaTitleStart: 'Planning a multilingual editorial ',
        ctaTitleEmphasis: 'platform',
        ctaTitleEnd: '?',
        ctaBody:
          'Share your languages, content architecture, and performance goals. We build fast static and React web platforms engineered for search, accessibility, and longevity.',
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
      'Each case is told through the technical problem, the chosen architecture, and the stack in operation. NDA engagements remain anonymized; public launches include a live production link.',
    filterAriaLabel: 'Filter work by discipline',
    filters: {
      all: 'All',
      aem: 'AEM',
      headless: 'Headless',
      web: 'Web',
      performance: 'Performance',
    },
    labels: {
      problem: 'PROBLEM',
      architecture: 'ARCHITECTURE',
      stack: 'STACK',
      readCaseCta: 'Read full case study',
      liveSiteCta: 'View live site',
    },
    detailLabels: {
      backToWork: 'All work',
      visitLiveSite: 'Visit live site',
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
    relatedEyebrow: 'FURTHER READING',
    relatedHeading: 'Related service & architecture case',
    relatedServiceLabel: 'RELATED SERVICE',
    relatedWorkLabel: 'RELATED CASE STUDY',
    closingEyebrow: 'NEXT STEP',
    closingTitle: 'Want to apply these patterns to your product?',
    closingCta: 'Talk to Grimm',
    editorialNote: {
      eyebrow: 'EDITORIAL SCOPE // PRODUCTION NOTES',
      title: 'Written from live architectures, not trend recaps.',
      body: 'Every article in the Grimm engineering journal documents patterns we build and audit in production: edge-delivered Adobe Experience Manager platforms, decoupled Shopify Storefront API architectures, static WOFF2 font pipelines, and measurable Core Web Vitals and WCAG 2.2 AA accessibility remediation. We publish fewer pieces with full technical trade-offs instead of generic summaries.',
      topicsEyebrow: 'CORE DISCIPLINES COVERED',
      topics: [
        {
          title: 'Adobe Experience Manager & Edge Delivery',
          description:
            'Reusable block libraries, Universal Editor authoring contracts, and multi-market governance.',
          serviceKey: 'aem',
        },
        {
          title: 'Shopify Headless & Storefront GraphQL',
          description:
            'Separating editorial reading paths from live inventory state, faceted search, and native checkout.',
          serviceKey: 'headless',
        },
        {
          title: 'Core Web Vitals & WCAG 2.2 AA',
          description:
            'Static font subsetting, LCP/CLS diagnostics, semantic HTML, and keyboard-first interfaces.',
          serviceKey: 'performance',
        },
        {
          title: 'React, TypeScript & Next.js Products',
          description:
            'Static exports, server-rendered web apps, bilingual routing, and token-driven design systems.',
          serviceKey: 'web',
        },
      ],
    },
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
    guideEyebrow: 'BEFORE WE SPEAK // PRACTICAL DETAILS',
    guideTitle: 'How to start a focused technical conversation.',
    guideCards: [
      {
        number: '01 // WHAT TO SHARE',
        title: 'Context beats a long brief',
        body: 'Tell us your current stack (AEM, Shopify, React/Next.js, or legacy frontend), the primary bottleneck you want to remove, and any hard launch dates or team constraints. Links to staging or production URLs are always welcome.',
      },
      {
        number: '02 // ENGAGEMENT MODELS',
        title: 'Three clear ways to work together',
        body: 'We work through milestone-scoped projects, dedicated weekly engineering capacity (minimum 10 hours/week), or focused technical audits for Core Web Vitals, WCAG 2.2 AA accessibility, and platform architecture.',
      },
      {
        number: '03 // DIRECT ENGINEERING',
        title: 'Direct access, UTC-3 timezone',
        body: 'Based in Porto Alegre, Brazil (UTC-3), with full overlap for US Eastern hours and afternoon overlap for Europe. You work directly with founder Rhuan Kisiolar and the engineers shipping the code, in English or Portuguese, with invoicing in BRL, USD, or EUR.',
      },
    ],
    howWeWorkLinkLabel: 'Read how we work, models, and FAQ',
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
