import { getAllPosts } from '@/lib/blog';
import {
  getBlogPostRoute,
  getRoute,
  getServiceRoute,
  getWorkRoute,
  SERVICE_KEYS,
  WORK_KEYS,
  type RouteKey,
} from '@/lib/i18n';
import { absoluteUrl, assetPath } from '@/lib/site';

export const dynamic = 'force-static';

interface SitemapEntry {
  url: string;
  lastModified: string;
  changeFrequency: 'weekly' | 'monthly';
  priority: string;
  alternates: {
    en?: string;
    ptBr?: string;
    xDefault: string;
  };
}

const STATIC_ROUTES: RouteKey[] = ['home', 'services', 'howWeWork', 'work', 'blog', 'contact'];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildEntries(): SitemapEntry[] {
  const buildDate = new Date().toISOString();

  const staticEntries: SitemapEntry[] = STATIC_ROUTES.flatMap((key) => {
    const enUrl = absoluteUrl(getRoute('en', key));
    const ptUrl = absoluteUrl(getRoute('pt-br', key));
    const priority = key === 'home' ? '1.0' : '0.8';
    const changeFrequency: 'weekly' | 'monthly' = key === 'blog' ? 'weekly' : 'monthly';
    const alternates = { en: enUrl, ptBr: ptUrl, xDefault: enUrl };

    return [
      { url: enUrl, lastModified: buildDate, changeFrequency, priority, alternates },
      { url: ptUrl, lastModified: buildDate, changeFrequency, priority, alternates },
    ];
  });

  const serviceEntries: SitemapEntry[] = SERVICE_KEYS.flatMap((key) => {
    const enUrl = absoluteUrl(getServiceRoute('en', key));
    const ptUrl = absoluteUrl(getServiceRoute('pt-br', key));
    const alternates = { en: enUrl, ptBr: ptUrl, xDefault: enUrl };

    return [
      {
        url: enUrl,
        lastModified: buildDate,
        changeFrequency: 'monthly',
        priority: '0.85',
        alternates,
      },
      {
        url: ptUrl,
        lastModified: buildDate,
        changeFrequency: 'monthly',
        priority: '0.85',
        alternates,
      },
    ];
  });

  const workEntries: SitemapEntry[] = WORK_KEYS.flatMap((key) => {
    const enUrl = absoluteUrl(getWorkRoute('en', key));
    const ptUrl = absoluteUrl(getWorkRoute('pt-br', key));
    const alternates = { en: enUrl, ptBr: ptUrl, xDefault: enUrl };

    return [
      {
        url: enUrl,
        lastModified: buildDate,
        changeFrequency: 'monthly',
        priority: '0.85',
        alternates,
      },
      {
        url: ptUrl,
        lastModified: buildDate,
        changeFrequency: 'monthly',
        priority: '0.85',
        alternates,
      },
    ];
  });

  const enPosts: SitemapEntry[] = getAllPosts('en').map((post) => {
    const enUrl = absoluteUrl(getBlogPostRoute('en', post.slug));
    const ptUrl = post.translationSlug
      ? absoluteUrl(getBlogPostRoute('pt-br', post.translationSlug))
      : undefined;
    return {
      url: enUrl,
      lastModified: `${post.date}T00:00:00.000Z`,
      changeFrequency: 'monthly',
      priority: '0.7',
      alternates: { en: enUrl, ...(ptUrl ? { ptBr: ptUrl } : {}), xDefault: enUrl },
    };
  });

  const ptPosts: SitemapEntry[] = getAllPosts('pt-br').map((post) => {
    const ptUrl = absoluteUrl(getBlogPostRoute('pt-br', post.slug));
    const enUrl = post.translationSlug
      ? absoluteUrl(getBlogPostRoute('en', post.translationSlug))
      : undefined;
    return {
      url: ptUrl,
      lastModified: `${post.date}T00:00:00.000Z`,
      changeFrequency: 'monthly',
      priority: '0.7',
      alternates: { ...(enUrl ? { en: enUrl } : {}), ptBr: ptUrl, xDefault: enUrl ?? ptUrl },
    };
  });

  return [...staticEntries, ...serviceEntries, ...workEntries, ...enPosts, ...ptPosts];
}

export function GET() {
  const entries = buildEntries();
  const cssHref = escapeXml(assetPath('/sitemap.css'));

  const urlsXml = entries
    .map((entry) => {
      const altLinks = [
        entry.alternates.en
          ? `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(entry.alternates.en)}" />`
          : null,
        entry.alternates.ptBr
          ? `    <xhtml:link rel="alternate" hreflang="pt-BR" href="${escapeXml(entry.alternates.ptBr)}" />`
          : null,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(entry.alternates.xDefault)}" />`,
      ]
        .filter(Boolean)
        .join('\n');

      return `  <url>
    <loc>${escapeXml(entry.url)}</loc>
${altLinks}
    <lastmod>${escapeXml(entry.lastModified)}</lastmod>
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="${cssHref}"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
