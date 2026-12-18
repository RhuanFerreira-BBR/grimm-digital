import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WorkCatalog } from '@/components/WorkCatalog';
import { getDictionary, getRoute, type Locale } from '@/lib/i18n';

interface WorkViewProps {
  locale: Locale;
}

export function WorkView({ locale }: WorkViewProps) {
  const dict = getDictionary(locale);
  const contactRoute = getRoute(locale, 'contact');

  return (
    <>
      <WorkCatalog dict={dict} />

      {/* Closing CTA */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {dict.workPage.closingEyebrow}
            </span>
            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[44px] md:leading-[1.08] font-medium text-bone">
              {dict.workPage.closingTitle}
            </h2>
          </div>

          <Link
            href={contactRoute}
            className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-candle text-on-candle text-sm font-medium rounded-sm transition-colors duration-200 hover:bg-candle-bright shrink-0"
          >
            <span>{dict.workPage.closingCta}</span>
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
