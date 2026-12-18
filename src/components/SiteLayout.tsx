import type { ReactNode } from 'react';
import { getAllPosts } from '@/lib/blog';
import type { Locale } from '@/lib/i18n';
import { DocumentShell } from './DocumentShell';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

interface SiteLayoutProps {
  locale: Locale;
  children: ReactNode;
}

function buildBlogTranslationMap() {
  const enToPt: Record<string, string> = {};
  const ptToEn: Record<string, string> = {};

  for (const post of getAllPosts('en')) {
    if (post.translationSlug) {
      enToPt[post.slug] = post.translationSlug;
      ptToEn[post.translationSlug] = post.slug;
    }
  }
  for (const post of getAllPosts('pt-br')) {
    if (post.translationSlug) {
      ptToEn[post.slug] = post.translationSlug;
      enToPt[post.translationSlug] = post.slug;
    }
  }

  return { enToPt, ptToEn };
}

export function SiteLayout({ locale, children }: SiteLayoutProps) {
  const blogTranslations = buildBlogTranslationMap();

  return (
    <DocumentShell locale={locale}>
      <SiteHeader locale={locale} blogTranslations={blogTranslations} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={locale} />
    </DocumentShell>
  );
}
