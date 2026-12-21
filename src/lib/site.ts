export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://grimmdev.com').replace(
  /\/+$/,
  '',
);

export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');

export const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xbgyapql';

export const CONTACT_EMAIL = 'contato@grimmdev.com';

const RAW_WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').trim();

export const WHATSAPP_DIGITS = RAW_WHATSAPP_NUMBER.replace(/\D/g, '');

export const WHATSAPP_HREF = WHATSAPP_DIGITS ? `https://wa.me/${WHATSAPP_DIGITS}` : '';

export const WHATSAPP_DISPLAY = RAW_WHATSAPP_NUMBER;

export const STUDIO_LOCATION = {
  en: 'Porto Alegre, Brazil',
  'pt-br': 'Porto Alegre, Brasil',
} as const;

export const STUDIO_LOCATION_SHORT = 'Porto Alegre, BR';

export const COMPANY_PROFILES = {
  linkedin: 'https://www.linkedin.com/company/grimmdev',
  github: 'https://github.com/grimmdevbr',
  clutch: 'https://clutch.co/profile/grimm',
  sameAs: [
    'https://www.linkedin.com/company/grimmdev',
    'https://github.com/grimmdevbr',
    'https://clutch.co/profile/grimm',
  ],
} as const;

export const FOUNDER = {
  name: 'Rhuan Kisiolar',
  jobTitle: {
    en: 'Founder & Principal Software Engineer',
    'pt-br': 'Fundador e Engenheiro de Software Principal',
  },
  linkedin: 'https://www.linkedin.com/in/rhuan-kisiolar/',
  github: 'https://github.com/RhuanFerreira-BBR',
  sameAs: ['https://www.linkedin.com/in/rhuan-kisiolar/', 'https://github.com/RhuanFerreira-BBR'],
} as const;

/**
 * Prefixes static assets stored under /public with NEXT_PUBLIC_BASE_PATH
 * so assets resolve identically on both grimmdev.com and GitHub Pages subpaths.
 */
export function assetPath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

/**
 * Builds an absolute canonical URL on the production domain.
 */
export function absoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
