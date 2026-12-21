import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getRoute, type Locale } from '@/lib/i18n';
import { assetPath, CONTACT_EMAIL } from '@/lib/site';

interface EpilogueCtaProps {
  locale: Locale;
  eyebrow: string;
  sealCaption: string;
  titleStart: string;
  titleEmphasis: string;
  titleEnd: string;
  body: string;
  ctaLabel: string;
}

export function EpilogueCta({
  locale,
  eyebrow,
  sealCaption,
  titleStart,
  titleEmphasis,
  titleEnd,
  body,
  ctaLabel,
}: EpilogueCtaProps) {
  const contactRoute = getRoute(locale, 'contact');

  return (
    <section className="border-t border-hairline py-12 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-8 flex flex-col gap-5">
          <div className="inline-flex items-center gap-5">
            <div className="relative shrink-0">
              <div
                className="pointer-events-none absolute -inset-3 candle-halo-soft candle-flame-flicker rounded-full"
                aria-hidden="true"
              />
              <img
                src={assetPath('/logo/grimm-seal-wax.svg')}
                alt=""
                aria-hidden="true"
                width={68}
                height={68}
                loading="lazy"
                className="relative w-[68px] h-[68px] wax-seal-shadow"
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {eyebrow}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
                {sealCaption}
              </span>
            </div>
          </div>

          <h2 className="font-headline text-[30px] leading-[1.12] md:text-[44px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone text-balance">
            {titleStart}
            <em className="italic text-candle">{titleEmphasis}</em>
            {titleEnd}
          </h2>

          <p className="text-lg text-bone-muted max-w-[60ch] leading-relaxed text-pretty">{body}</p>
        </div>

        <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
          <Link
            href={contactRoute}
            className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-candle text-on-candle text-sm font-medium rounded-sm transition-colors duration-200 hover:bg-candle-bright shrink-0"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            data-track-location="epilogue_cta"
            className="font-mono text-xs tracking-[0.12em] text-bone-muted hover:text-candle transition-colors duration-200 min-h-[44px] inline-flex items-center"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}
