import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { EngravingPlate } from '@/components/EngravingPlate';
import { EpilogueCta } from '@/components/EpilogueCta';
import { Reveal } from '@/components/Reveal';
import {
  getDictionary,
  getRoute,
  getServiceByKey,
  getServiceRoute,
  getWorkByKey,
  getWorkRoute,
  type Locale,
  type WorkKey,
} from '@/lib/i18n';
import { buildBreadcrumbListJsonLd, buildWorkCaseJsonLd } from '@/lib/seo';

interface WorkDetailViewProps {
  locale: Locale;
  workKey: WorkKey;
}

export function WorkDetailView({ locale, workKey }: WorkDetailViewProps) {
  const dict = getDictionary(locale);
  const work = getWorkByKey(locale, workKey);
  const { detail } = work;
  const labels = dict.workPage.detailLabels;

  const workRoute = getRoute(locale, 'work');
  const relatedService = getServiceByKey(locale, detail.relatedServiceKey);
  const relatedServiceRoute = getServiceRoute(locale, detail.relatedServiceKey);
  const jsonLd = buildWorkCaseJsonLd(locale, workKey);
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.work, pathname: workRoute },
    { name: work.title, pathname: getWorkRoute(locale, workKey) },
  ]);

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

      {/* Hero: Plate Label, Tags, Headline + Framed Engraving Plate */}
      <section className="py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div>
              <Link
                href={workRoute}
                className="group inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-[0.14em] text-bone-muted hover:text-candle transition-colors duration-200"
              >
                <ArrowLeft
                  className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{labels.backToWork}</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {work.plateCaption}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] bg-moss text-on-moss px-2.5 py-0.5 rounded-sm">
                {work.fig}
              </span>
            </div>

            <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
              {work.eyebrow}
            </span>

            <h1 className="font-display text-[40px] leading-[1.08] md:text-[60px] md:leading-[1.05] tracking-[-0.02em] font-medium text-bone text-balance">
              {detail.headlineStart}
              <em className="italic text-candle">{detail.headlineEmphasis}</em>
              {detail.headlineEnd}
            </h1>

            <p className="text-lg text-bone-muted max-w-[60ch] leading-relaxed text-pretty">
              {work.summary}
            </p>

            {work.liveUrl && (
              <div className="pt-1">
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 bg-transparent text-bone border border-bone/30 text-sm font-medium rounded-sm transition-colors duration-200 hover:border-candle hover:text-candle w-fit"
                >
                  <span>{labels.visitLiveSite}</span>
                  <ExternalLink className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <EngravingPlate
              src={work.image}
              alt={work.imageAlt}
              width={880}
              height={660}
              aspectClass="aspect-[4/3]"
              caption={work.plateCaption}
              badge={work.fig}
              priority
              withHalo
            />
          </div>
        </div>
      </section>

      {/* Context & Problem */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {labels.contextEyebrow}
            </span>
            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[38px] md:leading-[1.1] font-medium text-bone">
              {labels.contextTitle}
            </h2>
            <p className="drop-cap text-lg text-bone-muted max-w-[60ch] leading-relaxed text-pretty">
              {detail.context}
            </p>
          </div>

          <div className="lg:col-span-6 bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {labels.problemEyebrow}
            </span>
            <h2 className="font-headline text-[26px] leading-[1.15] md:text-[32px] font-medium text-bone">
              {labels.problemTitle}
            </h2>
            <p className="text-base text-bone-muted leading-relaxed text-pretty">
              {detail.problemFull}
            </p>
          </div>
        </div>
      </section>

      {/* Architecture & Decisions that mattered */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {labels.architectureEyebrow}
            </span>
            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[38px] md:leading-[1.1] font-medium text-bone">
              {labels.architectureTitle}
            </h2>
            <p className="text-lg text-bone-muted leading-relaxed text-pretty">
              {detail.architectureFull}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {labels.decisionsEyebrow}
              </span>
              <h2 className="font-headline text-[26px] leading-[1.15] md:text-[32px] font-medium text-bone">
                {labels.decisionsTitle}
              </h2>
            </div>

            <ul className="flex flex-col gap-4">
              {detail.decisions.map((decision) => (
                <li
                  key={decision}
                  className="bg-surface-soft border border-hairline rounded-md p-6 flex items-start gap-3.5"
                >
                  <Check
                    className="w-5 h-5 text-candle shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="text-base text-bone leading-relaxed">{decision}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Stack & Outcome */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <div className="bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {labels.stackEyebrow}
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-medium text-bone">
                {labels.stackTitle}
              </h2>
              <p className="text-sm text-bone-muted leading-relaxed">{detail.stackFull}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {detail.stackTags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs uppercase tracking-[0.12em] bg-surface border border-hairline text-bone px-2.5 py-1 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {labels.outcomeEyebrow}
              </span>
              <h2 className="font-headline text-[30px] leading-[1.12] md:text-[38px] md:leading-[1.1] font-medium text-bone">
                {labels.outcomeTitle}
              </h2>
              <p className="text-lg text-bone leading-relaxed text-pretty max-w-[62ch]">
                {detail.outcome}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related Service Link */}
      <section className="border-t border-hairline py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="flex flex-col gap-2 mb-6">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {labels.relatedServiceEyebrow}
            </span>
            <h2 className="font-headline text-[26px] leading-[1.15] md:text-[36px] font-medium text-bone">
              {labels.relatedServiceTitle}
            </h2>
          </div>

          <Link
            href={relatedServiceRoute}
            className="group bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors duration-200 hover:border-candle/50"
          >
            <div className="flex flex-col gap-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {relatedService.eyebrow}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] bg-moss text-on-moss px-2 py-0.5 rounded-sm">
                  {relatedService.badge}
                </span>
              </div>
              <h3 className="font-headline text-2xl sm:text-3xl font-medium text-bone group-hover:text-candle transition-colors duration-200">
                {relatedService.titlePlain}
              </h3>
              <p className="text-base text-bone-muted leading-relaxed">{relatedService.fullDesc}</p>
            </div>

            <span className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-candle shrink-0">
              <span>{relatedService.detail.linkLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </section>

      {/* Final Epilogue CTA */}
      <EpilogueCta
        locale={locale}
        eyebrow={labels.closingEyebrow}
        sealCaption={labels.closingSealCaption}
        titleStart={detail.ctaTitleStart}
        titleEmphasis={detail.ctaTitleEmphasis}
        titleEnd={detail.ctaTitleEnd}
        body={detail.ctaBody}
        ctaLabel={detail.ctaButton}
      />
    </>
  );
}
