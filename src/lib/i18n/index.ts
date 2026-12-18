import { enDictionary } from './en';
import { ptBrDictionary } from './pt-br';
import type { Dictionary, Locale, RouteKey } from './types';

export type { Dictionary, Locale, RouteKey, ServiceItem, WorkCase, WorkCategory } from './types';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALES: readonly Locale[] = ['en', 'pt-br'] as const;

export const ROUTES: Record<Locale, Record<RouteKey, string>> = {
  en: {
    home: '/',
    services: '/services/',
    work: '/work/',
    blog: '/blog/',
    contact: '/contact/',
  },
  'pt-br': {
    home: '/pt-br/',
    services: '/pt-br/servicos/',
    work: '/pt-br/trabalhos/',
    blog: '/pt-br/blog/',
    contact: '/pt-br/contato/',
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === 'pt-br' ? ptBrDictionary : enDictionary;
}

export function getRoute(locale: Locale, key: RouteKey): string {
  return ROUTES[locale][key];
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
