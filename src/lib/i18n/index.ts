import { enDictionary } from './en';
import { ptBrDictionary } from './pt-br';
import type {
  Dictionary,
  Locale,
  RouteKey,
  ServiceItem,
  ServiceKey,
  WorkCase,
  WorkKey,
} from './types';

export type {
  Dictionary,
  Locale,
  RouteKey,
  ServiceDetailContent,
  ServiceFaqItem,
  ServiceItem,
  ServiceKey,
  WorkCase,
  WorkCaseDetail,
  WorkCategory,
  WorkKey,
} from './types';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALES: readonly Locale[] = ['en', 'pt-br'] as const;
export const SERVICE_KEYS: readonly ServiceKey[] = [
  'web',
  'headless',
  'aem',
  'performance',
] as const;
export const WORK_KEYS: readonly WorkKey[] = [
  'aem-platform',
  'headless-commerce',
  'static-font-cdn',
  'trilingual-legal-portal',
] as const;

export const ROUTES: Record<Locale, Record<RouteKey, string>> = {
  en: {
    home: '/',
    services: '/services/',
    howWeWork: '/how-we-work/',
    work: '/work/',
    blog: '/blog/',
    contact: '/contact/',
  },
  'pt-br': {
    home: '/pt-br/',
    services: '/pt-br/servicos/',
    howWeWork: '/pt-br/como-trabalhamos/',
    work: '/pt-br/trabalhos/',
    blog: '/pt-br/blog/',
    contact: '/pt-br/contato/',
  },
};

export const SERVICE_SLUGS: Record<Locale, Record<ServiceKey, string>> = {
  en: {
    web: 'web-development',
    headless: 'headless-commerce',
    aem: 'adobe-experience-manager',
    performance: 'performance-accessibility',
  },
  'pt-br': {
    web: 'desenvolvimento-web',
    headless: 'commerce-headless',
    aem: 'adobe-experience-manager',
    performance: 'performance-acessibilidade',
  },
};

export const WORK_SLUGS: Record<Locale, Record<WorkKey, string>> = {
  en: {
    'aem-platform': 'global-aem-platform',
    'headless-commerce': 'headless-commerce-storefront',
    'static-font-cdn': 'static-font-cdn',
    'trilingual-legal-portal': 'trilingual-legal-portal',
  },
  'pt-br': {
    'aem-platform': 'plataforma-global-aem',
    'headless-commerce': 'storefront-commerce-headless',
    'static-font-cdn': 'cdn-estatica-de-fontes',
    'trilingual-legal-portal': 'portal-juridico-trilingue',
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === 'pt-br' ? ptBrDictionary : enDictionary;
}

export function getRoute(locale: Locale, key: RouteKey): string {
  return ROUTES[locale][key];
}

export function getServiceRoute(locale: Locale, key: ServiceKey): string {
  const slug = SERVICE_SLUGS[locale][key];
  return locale === 'pt-br' ? `/pt-br/servicos/${slug}/` : `/services/${slug}/`;
}

export function getServiceByKey(locale: Locale, key: ServiceKey): ServiceItem {
  const dict = getDictionary(locale);
  const found = dict.services.find((item) => item.id === key);
  if (!found) {
    throw new Error(`Unknown service key "${key}" for locale "${locale}"`);
  }
  return found;
}

export function getWorkRoute(locale: Locale, key: WorkKey): string {
  const slug = WORK_SLUGS[locale][key];
  return locale === 'pt-br' ? `/pt-br/trabalhos/${slug}/` : `/work/${slug}/`;
}

export function getWorkByKey(locale: Locale, key: WorkKey): WorkCase {
  const dict = getDictionary(locale);
  const found = dict.workCases.find((item) => item.id === key);
  if (!found) {
    throw new Error(`Unknown work key "${key}" for locale "${locale}"`);
  }
  return found;
}

export function getBlogPostRoute(locale: Locale, slug: string): string {
  return locale === 'pt-br' ? `/pt-br/blog/${slug}/` : `/blog/${slug}/`;
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'pt-br' : 'en';
}

export function formatDate(isoDate: string, locale: Locale): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year ?? 2026, (month ?? 1) - 1, day ?? 1));
  return new Intl.DateTimeFormat(locale === 'pt-br' ? 'pt-BR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
