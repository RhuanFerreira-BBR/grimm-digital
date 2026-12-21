import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown } from 'lucide-react';
import { EpilogueCta } from '@/components/EpilogueCta';
import { Reveal } from '@/components/Reveal';
import { getAllPosts } from '@/lib/blog';
import {
  getBlogPostRoute,
  getDictionary,
  getRoute,
  getServiceByKey,
  getServiceRoute,
  getWorkByKey,
  getWorkRoute,
  type Locale,
  type ServiceKey,
} from '@/lib/i18n';
import { buildBreadcrumbListJsonLd, buildFaqPageJsonLd, buildServiceJsonLd } from '@/lib/seo';
import { assetPath } from '@/lib/site';

interface ServiceDetailViewProps {
  locale: Locale;
  serviceKey: ServiceKey;
}

export function ServiceDetailView({ locale, serviceKey }: ServiceDetailViewProps) {
  const dict = getDictionary(locale);
  const service = getServiceByKey(locale, serviceKey);
  const { detail } = service;
  const labels = dict.serviceDetailPage;

  const servicesRoute = getRoute(locale, 'services');
  const contactRoute = getRoute(locale, 'contact');
  const relatedWork = getWorkByKey(locale, detail.relatedWorkId);
  const relatedPosts = getAllPosts(locale).filter((post) => post.relatedService === serviceKey);

  const serviceJsonLd = buildServiceJsonLd(locale, serviceKey);
  const faqJsonLd = buildFaqPageJsonLd(detail.faq);
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.services, pathname: servicesRoute },
    { name: service.titlePlain, pathname: getServiceRoute(locale, serviceKey) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero with chapter label */}
      <section className="py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-6">
          <div>
            <Link
              href={servicesRoute}
              className="group inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-[0.14em] text-bone-muted hover:text-candle transition-colors duration-200"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{labels.backToServices}</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {detail.chapterLabel}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] bg-moss text-on-moss px-2.5 py-0.5 rounded-sm">
              {service.badge}
            </span>
          </div>

          <h1 className="font-display text-[40px] leading-[1.08] md:text-[64px] md:leading-[1.05] tracking-[-0.02em] font-medium text-bone text-balance max-w-4xl">
            {detail.h1Prefix ?? service.titlePrefix}
            <em className="italic text-candle">{detail.h1Emphasis ?? service.titleEmphasis}</em>
          </h1>

          <p className="text-lg text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
            {service.fullDesc}
          </p>

          <div className="pt-2">
            <Link
              href={contactRoute}
              className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-candle text-on-candle text-sm font-medium rounded-sm transition-colors duration-200 hover:bg-candle-bright"
            >
              <span>{detail.heroCtaLabel}</span>
              <ArrowRight
                className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Definition Lead (GEO) */}
      <section className="border-t border-hairline py-8 md:py-12">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <p className="border-l-2 border-candle pl-5 md:pl-7 font-headline text-xl md:text-2xl leading-[1.5] text-bone max-w-[68ch] text-pretty">
            {detail.definition}
          </p>
        </div>
      </section>

      {/* What it is + Who it is for */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {labels.whatItIsEyebrow}
            </span>
            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[40px] md:leading-[1.1] font-medium text-bone">
              {labels.whatItIsTitle}
            </h2>
            <p className="drop-cap text-lg text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
              {detail.whatItIs[0]}
            </p>
            <p className="text-base text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
              {detail.whatItIs[1]}
            </p>
          </div>

          <aside className="lg:col-span-5 bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {labels.whoItIsForEyebrow}
              </span>
              <h2 className="font-headline text-2xl leading-snug font-medium text-bone">
                {labels.whoItIsForTitle}
              </h2>
            </div>

            <ul className="flex flex-col gap-4">
              {detail.whoItIsFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base text-bone-muted leading-relaxed"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-candle mt-2.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col gap-2 mb-10">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {labels.deliverablesEyebrow}
              </span>
              <h2 className="font-headline text-[30px] leading-[1.12] md:text-[40px] md:leading-[1.1] font-medium text-bone">
                {labels.deliverablesTitle}
              </h2>
            </div>
          </Reveal>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {detail.deliverables.map((item) => (
              <li
                key={item}
                className="bg-surface-soft border border-hairline rounded-md p-6 flex items-start gap-3.5"
              >
                <Check
                  className="w-5 h-5 text-candle shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="text-base text-bone leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process Summary */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col gap-2 mb-10">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {labels.processEyebrow}
              </span>
              <h2 className="font-headline text-[30px] leading-[1.12] md:text-[40px] md:leading-[1.1] font-medium text-bone">
                {labels.processTitle}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {detail.process.map((step) => (
              <article
                key={step.act}
                className="bg-surface-soft border border-hairline rounded-md p-6 flex flex-col gap-3 h-full"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {step.act}
                </span>
                <h3 className="font-headline text-2xl leading-snug font-medium text-bone">
                  {step.title}
                </h3>
                <p className="text-sm text-bone-muted leading-relaxed">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Work Case Link */}
      {relatedWork && (
        <section className="border-t border-hairline py-12 md:py-24">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12">
            <div className="flex flex-col gap-2 mb-8">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {labels.relatedWorkEyebrow}
              </span>
              <h2 className="font-headline text-[30px] leading-[1.12] md:text-[40px] md:leading-[1.1] font-medium text-bone">
                {labels.relatedWorkTitle}
              </h2>
            </div>

            <Link
              href={getWorkRoute(locale, relatedWork.id)}
              className="group bg-surface-soft border border-hairline rounded-md p-3 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-center transition-colors duration-200 hover:border-candle/50"
            >
              <div className="md:col-span-4 border border-hairline rounded-sm overflow-hidden bg-surface">
                <img
                  src={assetPath(relatedWork.image)}
                  alt={relatedWork.imageAlt}
                  width={880}
                  height={660}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>

              <div className="md:col-span-8 p-2 sm:p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                    {relatedWork.eyebrow}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] bg-moss text-on-moss px-2 py-0.5 rounded-sm shrink-0">
                    {relatedWork.fig}
                  </span>
                </div>
                <h3 className="font-headline text-2xl sm:text-3xl font-medium text-bone group-hover:text-candle transition-colors duration-200">
                  {relatedWork.title}
                </h3>
                <p className="text-base text-bone-muted leading-relaxed max-w-[60ch]">
                  {relatedWork.architecture}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-candle pt-1">
                  <span>
                    {labels.relatedWorkCta}: {relatedWork.title}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>

            {relatedPosts.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-4">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={getBlogPostRoute(locale, post.slug)}
                    className="group bg-surface-soft border border-hairline rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-200 hover:border-candle/50"
                  >
                    <div className="flex flex-col gap-1.5">
                      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-candle">
                        <BookOpen className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        <span>{dict.nav.blog}</span>
                      </span>
                      <h3 className="font-headline text-xl sm:text-2xl font-medium text-bone group-hover:text-candle transition-colors duration-200">
                        {post.title}
                      </h3>
                      <p className="text-sm text-bone-muted max-w-[65ch]">{post.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-candle shrink-0">
                      <span>{dict.blogPage.readArticle}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {labels.faqEyebrow}
            </span>
            <h2
              id="faq-heading"
              className="font-headline text-[30px] leading-[1.12] md:text-[40px] md:leading-[1.1] font-medium text-bone"
            >
              {labels.faqTitle}
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col divide-y divide-hairline border-y border-hairline">
            {detail.faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer min-h-[44px] font-headline text-xl sm:text-2xl text-bone hover:text-candle transition-colors duration-200 [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="w-5 h-5 text-candle shrink-0 transition-transform duration-200 group-open:rotate-180"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </summary>
                <p className="pt-3 pr-8 text-base text-bone-muted leading-relaxed max-w-[65ch]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Epilogue CTA */}
      <EpilogueCta
        locale={locale}
        eyebrow={labels.closingEyebrow}
        sealCaption={labels.closingSealCaption}
        titleStart={labels.closingTitleStart}
        titleEmphasis={labels.closingTitleEmphasis}
        titleEnd={labels.closingTitleEnd}
        body={labels.closingBody}
        ctaLabel={detail.heroCtaLabel}
      />
    </>
  );
}
