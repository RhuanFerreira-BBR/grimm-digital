import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getDictionary, getOtherLocale, getRoute, type Locale } from '@/lib/i18n';
import { assetPath } from '@/lib/site';

interface NotFoundViewProps {
  locale: Locale;
}

export function NotFoundView({ locale }: NotFoundViewProps) {
  const dict = getDictionary(locale);
  const t = dict.notFound;
  const otherLocale = getOtherLocale(locale);

  return (
    <section className="py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-6 items-start">
        <div className="inline-flex items-center gap-4">
          <img
            src={assetPath('/logo/grimm-seal-wax.svg')}
            alt=""
            aria-hidden="true"
            width={56}
            height={56}
            className="w-14 h-14 wax-seal-shadow shrink-0"
          />
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
            {t.eyebrow}
          </span>
        </div>

        <h1 className="font-display text-[40px] leading-[1.08] md:text-[64px] md:leading-[1.05] font-medium text-bone text-balance">
          {t.titleStart}
          <em className="italic text-candle">{t.titleEmphasis}</em>
          {t.titleEnd}
        </h1>

        <p className="text-lg text-bone-muted max-w-[58ch] leading-relaxed text-pretty">{t.body}</p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href={getRoute(locale, 'home')}
            className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 bg-candle text-on-candle text-sm font-medium rounded-sm hover:bg-candle-bright transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{t.homeCta}</span>
          </Link>

          <Link
            href={getRoute(locale, 'services')}
            className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 bg-transparent text-bone border border-bone/30 text-sm font-medium rounded-sm hover:border-candle hover:text-candle transition-colors duration-200"
          >
            <span>{t.servicesCta}</span>
          </Link>

          <Link
            href={getRoute(locale, 'contact')}
            className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 bg-transparent text-bone border border-bone/30 text-sm font-medium rounded-sm hover:border-candle hover:text-candle transition-colors duration-200"
          >
            <span>{t.contactCta}</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-hairline w-full max-w-md">
          <Link
            href={getRoute(otherLocale, 'home')}
            className="group inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-[0.14em] text-bone-muted hover:text-candle transition-colors duration-200"
          >
            <span>{t.otherLocaleLabel}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
