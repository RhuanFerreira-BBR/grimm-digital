import Link from 'next/link';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { getAllPosts } from '@/lib/blog';
import {
  formatDate,
  getBlogPostRoute,
  getDictionary,
  getRoute,
  getServiceRoute,
  type Locale,
} from '@/lib/i18n';
import { buildBreadcrumbListJsonLd, buildCollectionPageJsonLd } from '@/lib/seo';
import { assetPath } from '@/lib/site';

interface BlogIndexViewProps {
  locale: Locale;
}

export function BlogIndexView({ locale }: BlogIndexViewProps) {
  const dict = getDictionary(locale);
  const posts = getAllPosts(locale);
  const blogPath = getRoute(locale, 'blog');
  const contactRoute = getRoute(locale, 'contact');
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.blog, pathname: blogPath },
  ]);
  const blogJsonLd = buildCollectionPageJsonLd({
    locale,
    type: 'Blog',
    name: dict.meta.blog.title,
    description: dict.meta.blog.description,
    pathname: blogPath,
    items: posts.map((post) => ({
      name: post.title,
      pathname: getBlogPostRoute(locale, post.slug),
      description: post.description,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <section className="py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
            {dict.blogPage.eyebrow}
          </span>
          <h1 className="font-display text-[40px] leading-[1.08] md:text-[64px] md:leading-[1.05] tracking-[-0.02em] font-medium text-bone text-balance">
            {dict.blogPage.titleStart}
            <em className="italic text-candle">{dict.blogPage.titleEmphasis}</em>
            {dict.blogPage.titleEnd}
          </h1>
          <p className="text-lg text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
            {dict.blogPage.intro}
          </p>
        </div>
      </section>

      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          {posts.length === 0 ? (
            <p className="text-bone-muted font-mono text-sm">{dict.blogPage.emptyState}</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {posts.map((post, idx) => (
                <article
                  key={post.slug}
                  className="bg-surface-soft border border-hairline rounded-md p-2 flex flex-col gap-5 transition-all duration-200 hover:border-candle/50 hover:-translate-y-0.5"
                >
                  {post.cover && (
                    <Link
                      href={getBlogPostRoute(locale, post.slug)}
                      className="block border border-hairline rounded-sm overflow-hidden bg-surface"
                    >
                      <img
                        src={assetPath(post.cover)}
                        alt={post.coverAlt ?? post.title}
                        width={880}
                        height={660}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding={idx === 0 ? 'sync' : 'async'}
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        className="w-full aspect-[4/3] object-cover block"
                      />
                    </Link>
                  )}

                  <div className="px-4 pb-5 flex flex-col gap-4 flex-1">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
                      <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock
                          className="w-3.5 h-3.5 text-candle"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        {post.readingTimeMinutes} {dict.blogPage.readingTimeSuffix}
                      </span>
                    </div>

                    <h2 className="font-headline text-2xl sm:text-[28px] leading-snug font-medium text-bone">
                      <Link
                        href={getBlogPostRoute(locale, post.slug)}
                        className="hover:text-candle transition-colors duration-200"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-base text-bone-muted leading-relaxed flex-1">
                      {post.description}
                    </p>

                    <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-muted border border-hairline bg-surface px-2.5 py-1 rounded-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={getBlogPostRoute(locale, post.slug)}
                        className="group inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-candle hover:text-bone transition-colors duration-200"
                      >
                        <BookOpen className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        <span>{dict.blogPage.readArticle}</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Editorial Scope & Core Disciplines */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {dict.blogPage.editorialNote.eyebrow}
            </span>
            <h2 className="font-headline text-[28px] leading-[1.15] md:text-[36px] md:leading-[1.1] font-medium text-bone">
              {dict.blogPage.editorialNote.title}
            </h2>
            <p className="text-base text-bone-muted leading-relaxed text-pretty">
              {dict.blogPage.editorialNote.body}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
              {dict.blogPage.editorialNote.topicsEyebrow}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {dict.blogPage.editorialNote.topics.map((topic) => (
                <Link
                  key={topic.serviceKey}
                  href={getServiceRoute(locale, topic.serviceKey)}
                  className="group bg-surface-soft border border-hairline rounded-md p-5 flex flex-col gap-2 hover:border-candle/50 transition-colors duration-200"
                >
                  <h3 className="font-headline text-xl font-medium text-bone group-hover:text-candle transition-colors duration-200">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-bone-muted leading-relaxed">{topic.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {dict.blogPage.closingEyebrow}
            </span>
            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[44px] md:leading-[1.08] font-medium text-bone">
              {dict.blogPage.closingTitle}
            </h2>
          </div>

          <Link
            href={contactRoute}
            className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-candle text-on-candle text-sm font-medium rounded-sm transition-colors duration-200 hover:bg-candle-bright shrink-0"
          >
            <span>{dict.blogPage.closingCta}</span>
            <ArrowRight
              className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
