import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import {
  getBlogPostRoute,
  getRoute,
  getServiceRoute,
  SERVICE_KEYS,
  type RouteKey,
} from '@/lib/i18n';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const STATIC_ROUTES: RouteKey[] = ['home', 'services', 'work', 'blog', 'contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const buildDate = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.flatMap((key) => {
    const enUrl = absoluteUrl(getRoute('en', key));
    const ptUrl = absoluteUrl(getRoute('pt-br', key));
    const priority = key === 'home' ? 1.0 : 0.8;
    const changeFrequency: 'weekly' | 'monthly' = key === 'blog' ? 'weekly' : 'monthly';
    const alternates = {
      languages: {
        en: enUrl,
        'pt-BR': ptUrl,
        'x-default': enUrl,
      },
    };

    return [
      {
        url: enUrl,
        lastModified: buildDate,
        changeFrequency,
        priority,
        alternates,
      },
      {
        url: ptUrl,
        lastModified: buildDate,
        changeFrequency,
        priority,
        alternates,
      },
    ];
  });

  const serviceEntries: MetadataRoute.Sitemap = SERVICE_KEYS.flatMap((key) => {
    const enUrl = absoluteUrl(getServiceRoute('en', key));
    const ptUrl = absoluteUrl(getServiceRoute('pt-br', key));
    const alternates = {
      languages: {
        en: enUrl,
        'pt-BR': ptUrl,
        'x-default': enUrl,
      },
    };

    return [
      {
        url: enUrl,
        lastModified: buildDate,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
        alternates,
      },
      {
        url: ptUrl,
        lastModified: buildDate,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
        alternates,
      },
    ];
  });

  const enPosts = getAllPosts('en').map((post) => {
    const enUrl = absoluteUrl(getBlogPostRoute('en', post.slug));
    const ptUrl = post.translationSlug
      ? absoluteUrl(getBlogPostRoute('pt-br', post.translationSlug))
      : absoluteUrl(getRoute('pt-br', 'blog'));
    return {
      url: enUrl,
      lastModified: new Date(`${post.date}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: {
          en: enUrl,
          'pt-BR': ptUrl,
          'x-default': enUrl,
        },
      },
    };
  });

  const ptPosts = getAllPosts('pt-br').map((post) => {
    const ptUrl = absoluteUrl(getBlogPostRoute('pt-br', post.slug));
    const enUrl = post.translationSlug
      ? absoluteUrl(getBlogPostRoute('en', post.translationSlug))
      : absoluteUrl(getRoute('en', 'blog'));
    return {
      url: ptUrl,
      lastModified: new Date(`${post.date}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: {
          en: enUrl,
          'pt-BR': ptUrl,
          'x-default': enUrl,
        },
      },
    };
  });

  return [...staticEntries, ...serviceEntries, ...enPosts, ...ptPosts];
}
