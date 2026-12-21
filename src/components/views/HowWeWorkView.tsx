import { Check, ChevronDown } from 'lucide-react';
import { EpilogueCta } from '@/components/EpilogueCta';
import { Reveal } from '@/components/Reveal';
import { getDictionary, getRoute, type Locale } from '@/lib/i18n';
import { buildBreadcrumbListJsonLd, buildFaqPageJsonLd } from '@/lib/seo';

interface HowWeWorkViewProps {
  locale: Locale;
}

export function HowWeWorkView({ locale }: HowWeWorkViewProps) {
  const dict = getDictionary(locale);
  const t = dict.howWeWorkPage;
  const faqJsonLd = buildFaqPageJsonLd(t.faq.items);
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.howWeWork, pathname: getRoute(locale, 'howWeWork') },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {t.eyebrow}
            </span>
            <span className="h-px flex-1 max-w-[64px] bg-hairline" aria-hidden="true" />
          </div>

          <h1 className="font-display text-[40px] leading-[1.08] md:text-[64px] md:leading-[1.05] tracking-[-0.02em] font-medium text-bone text-balance max-w-4xl">
            {t.titleStart}
            <em className="italic text-candle">{t.titleEmphasis}</em>
            {t.titleEnd}
          </h1>

          <p className="text-lg text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
            {t.subcopy}
          </p>
        </div>
      </section>

      {/* Where we are */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {t.whereWeAre.eyebrow}
            </span>
            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[40px] md:leading-[1.1] font-medium text-bone">
              {t.whereWeAre.title}
            </h2>
            <p className="drop-cap text-lg text-bone-muted max-w-[60ch] leading-relaxed text-pretty">
              {t.whereWeAre.body}
            </p>
          </div>

          <div className="lg:col-span-6 bg-surface-soft border border-hairline rounded-md divide-y divide-hairline">
            {t.whereWeAre.specs.map((spec) => (
              <div
                key={spec.label}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle shrink-0">
                  {spec.label}
                </span>
                <span className="text-sm text-bone sm:text-right">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models (3 hairline cards) */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col gap-2 mb-10">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {t.engagementModels.eyebrow}
              </span>
              <h2 className="font-headline text-[30px] leading-[1.12] md:text-[44px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone">
                {t.engagementModels.title}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {t.engagementModels.items.map((model) => (
              <article
                key={model.number}
                className="bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-3 h-full transition-all duration-200 hover:border-bone/30 hover:-translate-y-0.5"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {model.number}
                </span>
                <h3 className="font-headline text-2xl leading-snug font-medium text-bone">
                  {model.title}
                </h3>
                <p className="text-base text-bone-muted leading-relaxed">{model.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How a project runs (Four Acts — consistent with Home method section) */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col gap-2 mb-10">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {t.howProjectRuns.eyebrow}
              </span>
              <h2 className="font-headline text-[30px] leading-[1.12] md:text-[44px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone">
                {t.howProjectRuns.title}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {t.howProjectRuns.acts.map((act) => (
              <article
                key={act.act}
                className="bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-4 h-full transition-all duration-200 hover:border-bone/30 hover:-translate-y-0.5"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {act.act}
                </span>
                <h3 className="font-headline text-2xl leading-snug font-medium text-bone">
                  {act.title}
                </h3>
                <p className="text-base text-bone-muted leading-relaxed">{act.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Communication + What we need from you */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {t.communication.eyebrow}
            </span>
            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[40px] md:leading-[1.1] font-medium text-bone">
              {t.communication.title}
            </h2>
            <ul className="flex flex-col divide-y divide-hairline border-y border-hairline">
              {t.communication.items.map((item) => (
                <li
                  key={item}
                  className="py-4 flex items-start gap-3.5 text-base text-bone leading-relaxed"
                >
                  <Check
                    className="w-5 h-5 text-candle shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5 bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-moss shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {t.whatWeNeed.eyebrow}
              </span>
            </div>
            <h2 className="font-headline text-2xl leading-snug font-medium text-bone">
              {t.whatWeNeed.title}
            </h2>
            <p className="text-base text-bone-muted leading-relaxed text-pretty">
              {t.whatWeNeed.body}
            </p>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {t.faq.eyebrow}
            </span>
            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[40px] md:leading-[1.1] font-medium text-bone">
              {t.faq.title}
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col divide-y divide-hairline border-y border-hairline">
            {t.faq.items.map((item) => (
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

      {/* Final Epilogue CTA */}
      <EpilogueCta
        locale={locale}
        eyebrow={t.closing.eyebrow}
        sealCaption={t.closing.sealCaption}
        titleStart={t.closing.titleStart}
        titleEmphasis={t.closing.titleEmphasis}
        titleEnd={t.closing.titleEnd}
        body={t.closing.body}
        ctaLabel={t.closing.cta}
      />
    </>
  );
}
