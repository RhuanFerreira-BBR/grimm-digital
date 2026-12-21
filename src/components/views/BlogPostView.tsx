import Link from 'next/link';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { EngravingPlate } from '@/components/EngravingPlate';
import { MdxContent } from '@/components/MdxContent';
import type { BlogPost, BlogPostSummary } from '@/lib/blog';
import {
  formatDate,
  getBlogPostRoute,
  getDictionary,
  getRoute,
  getServiceByKey,
  getServiceRoute,
  getWorkByKey,
  getWorkRoute,
  type Locale,
} from '@/lib/i18n';
import { buildBlogPostingJsonLd, buildBreadcrumbListJsonLd } from '@/lib/seo';
import { absoluteUrl, FOUNDER } from '@/lib/site';

interface BlogPostViewProps {
  locale: Locale;
  post: BlogPost;
  adjacent: { prev: BlogPostSummary | null; next: BlogPostSummary | null };
}

export async function BlogPostView({ locale, post, adjacent }: BlogPostViewProps) {
  const dict = getDictionary(locale);
  const blogRoute = getRoute(locale, 'blog');
  const postPathname = getBlogPostRoute(locale, post.slug);
  const postUrl = absoluteUrl(postPathname);

  const relatedService = post.relatedService ? getServiceByKey(locale, post.relatedService) : null;
  const relatedWork = post.relatedWork ? getWorkByKey(locale, post.relatedWork) : null;

  const jsonLd = buildBlogPostingJsonLd({
    title: post.title,
    description: post.description,
    date: post.date,
    locale,
    url: postUrl,
    tags: post.tags,
    image: post.cover,
  });

  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.blog, pathname: blogRoute },
    { name: post.title, pathname: postPathname },
  ]);

  const showToc = post.headings.length >= 2;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          {/* Back link */}
          <div className="mb-8">
            <Link
              href={blogRoute}
              className="group inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-[0.14em] text-bone-muted hover:text-candle transition-colors duration-200"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{dict.blogPage.backToBlog}</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="max-w-3xl flex flex-col gap-5 mb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
              <time dateTime={post.date}>
                {dict.blogPage.publishedOn} {formatDate(post.date, locale)}
              </time>
              <span aria-hidden="true">·</span>
              <span>
                {locale === 'pt-br' ? 'Por' : 'By'}{' '}
                <a
                  href={FOUNDER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone hover:text-candle transition-colors duration-200 underline decoration-hairline hover:decoration-candle underline-offset-4"
                >
                  {FOUNDER.name}
                </a>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-bone-muted">
                <Clock className="w-3.5 h-3.5 text-candle" strokeWidth={1.5} aria-hidden="true" />
                {post.readingTimeMinutes} {dict.blogPage.readingTimeSuffix}
              </span>
            </div>

            <h1 className="font-display text-[36px] leading-[1.1] md:text-[56px] md:leading-[1.06] tracking-[-0.02em] font-medium text-bone text-balance">
              {post.title}
            </h1>

            <p className="text-lg text-bone-muted leading-relaxed text-pretty">
              {post.description}
            </p>

            {post.tags.length > 0 && (
              <div
                className="flex flex-wrap items-center gap-2 pt-1"
                aria-label={dict.blogPage.tagsLabel}
              >
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs uppercase tracking-[0.14em] bg-surface-soft border border-hairline text-bone-muted px-2.5 py-1 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Optional Cover Engraving Plate */}
          {post.cover && (
            <div className="max-w-4xl mb-12">
              <EngravingPlate
                src={post.cover}
                alt={post.coverAlt ?? post.title}
                width={880}
                height={660}
                aspectClass="aspect-[4/3]"
                caption={post.coverCaption ?? post.title.toUpperCase()}
                badge={dict.locale.toUpperCase()}
                priority
              />
            </div>
          )}

          {/* Content + Table of Contents */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start border-t border-hairline pt-10">
            {showToc && (
              <aside
                aria-label={dict.blogPage.tocTitle}
                className="lg:col-span-4 lg:order-2 lg:sticky lg:top-28 bg-surface-soft border border-hairline rounded-md p-6"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle block mb-4">
                  {dict.blogPage.tocTitle}
                </span>
                <nav aria-label={dict.blogPage.tocTitle}>
                  <ul className="flex flex-col gap-1">
                    {post.headings.map((heading) => (
                      <li
                        key={heading.id}
                        className={heading.level === 3 ? 'pl-4 border-l border-hairline' : ''}
                      >
                        <a
                          href={`#${heading.id}`}
                          className="block py-1.5 text-sm text-bone-muted hover:text-candle transition-colors duration-200 leading-snug"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
            )}

            <div className={showToc ? 'lg:col-span-8 lg:order-1' : 'lg:col-span-10'}>
              <MdxContent source={post.content} />
            </div>
          </div>

          {/* Related Service & Architecture Case */}
          {(relatedService || relatedWork) && (
            <section
              aria-labelledby="related-reading-heading"
              className="mt-16 pt-10 border-t border-hairline"
            >
              <div className="flex flex-col gap-2 mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {dict.blogPage.relatedEyebrow}
                </span>
                <h2
                  id="related-reading-heading"
                  className="font-headline text-2xl sm:text-3xl font-medium text-bone"
                >
                  {dict.blogPage.relatedHeading}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedService && (
                  <Link
                    href={getServiceRoute(locale, relatedService.id)}
                    className="group bg-surface-soft border border-hairline rounded-md p-6 flex flex-col gap-3 hover:border-candle/50 transition-colors duration-200"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                      {dict.blogPage.relatedServiceLabel}
                    </span>
                    <h3 className="font-headline text-xl sm:text-2xl font-medium text-bone group-hover:text-candle transition-colors duration-200">
                      {relatedService.titlePlain}
                    </h3>
                    <p className="text-sm text-bone-muted leading-relaxed flex-1">
                      {relatedService.shortDesc}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-candle pt-1">
                      <span>{relatedService.detail.linkLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                )}

                {relatedWork && (
                  <Link
                    href={getWorkRoute(locale, relatedWork.id)}
                    className="group bg-surface-soft border border-hairline rounded-md p-6 flex flex-col gap-3 hover:border-candle/50 transition-colors duration-200"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                      {dict.blogPage.relatedWorkLabel}
                    </span>
                    <h3 className="font-headline text-xl sm:text-2xl font-medium text-bone group-hover:text-candle transition-colors duration-200">
                      {relatedWork.title}
                    </h3>
                    <p className="text-sm text-bone-muted leading-relaxed flex-1">
                      {relatedWork.summary}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-candle pt-1">
                      <span>
                        {dict.workPage.labels.readCaseCta}: {relatedWork.title}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                )}
              </div>
            </section>
          )}

          {/* Previous / Next Post Navigation */}
          {(adjacent.prev || adjacent.next) && (
            <nav
              aria-label={locale === 'pt-br' ? 'Navegação entre artigos' : 'Post navigation'}
              className="mt-16 pt-8 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <div>
                {adjacent.prev && (
                  <Link
                    href={getBlogPostRoute(locale, adjacent.prev.slug)}
                    className="group bg-surface-soft border border-hairline rounded-md p-6 flex flex-col gap-2 hover:border-candle/50 transition-colors duration-200"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-candle">
                      <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      {dict.blogPage.previousPost}
                    </span>
                    <span className="font-headline text-xl text-bone group-hover:text-candle transition-colors duration-200">
                      {adjacent.prev.title}
                    </span>
                  </Link>
                )}
              </div>

              <div>
                {adjacent.next && (
                  <Link
                    href={getBlogPostRoute(locale, adjacent.next.slug)}
                    className="group bg-surface-soft border border-hairline rounded-md p-6 flex flex-col gap-2 sm:items-end sm:text-right hover:border-candle/50 transition-colors duration-200"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-candle">
                      {dict.blogPage.nextPost}
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-headline text-xl text-bone group-hover:text-candle transition-colors duration-200">
                      {adjacent.next.title}
                    </span>
                  </Link>
                )}
              </div>
            </nav>
          )}
        </div>
      </article>
    </>
  );
}
