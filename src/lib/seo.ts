import type { Metadata, Viewport } from 'next';
import {
  getDictionary,
  getRoute,
  getServiceByKey,
  getServiceRoute,
  getWorkByKey,
  getWorkRoute,
  type Locale,
  type RouteKey,
  type ServiceFaqItem,
  type ServiceKey,
  type WorkKey,
} from './i18n';
import { absoluteUrl, assetPath, CONTACT_EMAIL, SITE_URL } from './site';

export const SHARED_LAYOUT_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: assetPath('/favicon.svg'), type: 'image/svg+xml' },
      { url: assetPath('/favicon-32x32.png'), sizes: '32x32', type: 'image/png' },
      { url: assetPath('/icon-512.png'), sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: assetPath('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' }],
  },
};

export const SHARED_VIEWPORT: Viewport = {
  themeColor: '#0A0A0B',
  colorScheme: 'dark',
};

export interface PageMetadataOptions {
  locale: Locale;
  title: string;
  description: string;
  pathname: string;
  enPathname: string;
  ptPathname: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  tags?: string[];
  ogImage?: string;
}

export function buildPageMetadata({
  locale,
  title,
  description,
  pathname,
  enPathname,
  ptPathname,
  type = 'website',
  publishedTime,
  tags,
  ogImage,
}: PageMetadataOptions): Metadata {
  const dict = getDictionary(locale);
  const canonicalUrl = absoluteUrl(pathname);
  const enUrl = absoluteUrl(enPathname);
  const ptUrl = absoluteUrl(ptPathname);
  const defaultOgImage = locale === 'pt-br' ? '/og-image-pt.png' : '/og-image.png';
  const resolvedOgImage = absoluteUrl(ogImage ?? defaultOgImage);

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        'pt-BR': ptUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: dict.brand.name,
      locale: dict.ogLocale,
      alternateLocale: locale === 'en' ? ['pt_BR'] : ['en_US'],
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(tags && tags.length > 0 ? { tags } : {}),
      images: [
        {
          url: resolvedOgImage,
          width: 1200,
          height: 630,
          alt: `${dict.brand.name} — ${dict.brand.tagline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [resolvedOgImage],
    },
  };
}

export function buildStaticRouteMetadata(locale: Locale, routeKey: RouteKey): Metadata {
  const dict = getDictionary(locale);
  const meta = dict.meta[routeKey];
  return buildPageMetadata({
    locale,
    title: meta.title,
    description: meta.description,
    pathname: getRoute(locale, routeKey),
    enPathname: getRoute('en', routeKey),
    ptPathname: getRoute('pt-br', routeKey),
  });
}

export function buildServicePageMetadata(locale: Locale, serviceKey: ServiceKey): Metadata {
  const service = getServiceByKey(locale, serviceKey);
  return buildPageMetadata({
    locale,
    title: service.detail.metaTitle,
    description: service.detail.metaDescription,
    pathname: getServiceRoute(locale, serviceKey),
    enPathname: getServiceRoute('en', serviceKey),
    ptPathname: getServiceRoute('pt-br', serviceKey),
  });
}

export function buildWorkPageMetadata(locale: Locale, workKey: WorkKey): Metadata {
  const work = getWorkByKey(locale, workKey);
  return buildPageMetadata({
    locale,
    title: work.detail.metaTitle,
    description: work.detail.metaDescription,
    pathname: getWorkRoute(locale, workKey),
    enPathname: getWorkRoute('en', workKey),
    ptPathname: getWorkRoute('pt-br', workKey),
    type: 'article',
    ogImage: work.image,
  });
}

export function buildOrganizationJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  // TODO: Populate with official Grimm social profiles (GitHub, LinkedIn, etc.) once live.
  const sameAs: string[] = [];

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: dict.brand.name,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/icon-512.png'),
      width: 512,
      height: 512,
    },
    email: CONTACT_EMAIL,
    description: dict.meta.home.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Porto Alegre',
      addressRegion: 'RS',
      addressCountry: 'BR',
    },
    areaServed: [
      {
        '@type': 'Country',
        name: 'Brazil',
      },
      {
        '@type': 'Place',
        name: 'Worldwide',
      },
    ],
    knowsAbout: [
      'AEM',
      'Adobe Experience Manager',
      'AEM Edge Delivery Services',
      'Shopify',
      'Headless Commerce',
      'React',
      'TypeScript',
      'Next.js',
      'Web Performance',
      'Web Accessibility (WCAG AA)',
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: dict.brand.name,
    url: absoluteUrl(getRoute(locale, 'home')),
    inLanguage: dict.htmlLang,
    description: dict.meta.home.description,
  };
}

export function buildServiceJsonLd(locale: Locale, serviceKey: ServiceKey) {
  const dict = getDictionary(locale);
  const service = getServiceByKey(locale, serviceKey);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.titlePlain,
    serviceType: service.detail.serviceType,
    description: service.detail.metaDescription,
    url: absoluteUrl(getServiceRoute(locale, serviceKey)),
    inLanguage: dict.htmlLang,
    provider: {
      '@type': 'Organization',
      name: dict.brand.name,
      url: SITE_URL,
      email: CONTACT_EMAIL,
    },
    areaServed: [
      {
        '@type': 'Country',
        name: 'Brazil',
      },
      {
        '@type': 'Place',
        name: 'Worldwide (Remote)',
      },
    ],
  };
}

export function buildWorkCaseJsonLd(locale: Locale, workKey: WorkKey) {
  const dict = getDictionary(locale);
  const work = getWorkByKey(locale, workKey);
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: work.title,
    headline: `${work.detail.headlineStart}${work.detail.headlineEmphasis}${work.detail.headlineEnd}`,
    description: work.detail.metaDescription,
    url: absoluteUrl(getWorkRoute(locale, workKey)),
    inLanguage: dict.htmlLang,
    image: absoluteUrl(work.image),
    keywords: work.detail.stackTags.join(', '),
    about: work.eyebrow,
    creator: {
      '@type': 'Organization',
      name: dict.brand.name,
      url: SITE_URL,
      email: CONTACT_EMAIL,
    },
  };
}

export function buildFaqPageJsonLd(items: ServiceFaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export interface BreadcrumbItem {
  name: string;
  pathname: string;
}

export function buildBreadcrumbListJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: absoluteUrl(entry.pathname),
    })),
  };
}

export function buildBlogPostingJsonLd(options: {
  title: string;
  description: string;
  date: string;
  locale: Locale;
  url: string;
  tags: string[];
  image?: string;
}) {
  const dict = getDictionary(options.locale);
  const fallbackImage = options.locale === 'pt-br' ? '/og-image-pt.png' : '/og-image.png';
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: options.title,
    description: options.description,
    datePublished: options.date,
    dateModified: options.date,
    inLanguage: dict.htmlLang,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': options.url,
    },
    image: absoluteUrl(options.image ?? fallbackImage),
    keywords: options.tags.join(', '),
    author: {
      '@type': 'Organization',
      name: dict.brand.name,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: dict.brand.name,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/icon-512.png'),
      },
    },
  };
}
