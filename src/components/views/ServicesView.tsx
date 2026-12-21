import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EngravingPlate } from '@/components/EngravingPlate';
import { EpilogueCta } from '@/components/EpilogueCta';
import { Reveal } from '@/components/Reveal';
import {
  getDictionary,
  getRoute,
  getServiceRoute,
  type Locale,
  type ServiceItem,
} from '@/lib/i18n';
import { buildBreadcrumbListJsonLd, buildCollectionPageJsonLd } from '@/lib/seo';

interface ServicesViewProps {
  locale: Locale;
}

function ServiceChapter({ locale, service }: { locale: Locale; service: ServiceItem }) {
  const href = getServiceRoute(locale, service.id);

  return (
    <section id={service.id} className="border-t border-hairline py-12 md:py-24 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
            {service.eyebrow}
          </span>
          <h2 className="font-headline text-[30px] leading-[1.12] md:text-[44px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone text-balance">
            <Link href={href} className="hover:text-candle transition-colors duration-200">
              {service.titlePrefix}
              <em className="italic text-candle">{service.titleEmphasis}</em>
            </Link>
          </h2>
          <span className="font-mono text-xs uppercase tracking-[0.14em] bg-moss text-on-moss px-2.5 py-1 rounded-sm w-fit mt-1">
            {service.badge}
          </span>

          <Link
            href={href}
            className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-bone hover:text-candle transition-colors duration-200 w-fit mt-2"
          >
            <span className="border-b border-hairline group-hover:border-candle pb-0.5 transition-colors duration-200">
              {service.detail.linkLabel}
            </span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <p className="text-lg text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
            {service.fullDesc}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.subItems.map((sub) => (
              <div
                key={sub.title}
                className="bg-surface-soft border border-hairline rounded-md p-6 transition-colors duration-200 hover:border-bone/30"
              >
                <h3 className="font-headline text-2xl leading-snug font-medium text-bone mb-2">
                  {sub.title}
                </h3>
                <p className="text-sm text-bone-muted leading-relaxed">{sub.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesView({ locale }: ServicesViewProps) {
  const dict = getDictionary(locale);
  const firstHalf = dict.services.slice(0, 2);
  const secondHalf = dict.services.slice(2);
  const servicesPath = getRoute(locale, 'services');
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.services, pathname: servicesPath },
  ]);
  const collectionJsonLd = buildCollectionPageJsonLd({
    locale,
    name: dict.meta.services.title,
    description: dict.meta.services.description,
    pathname: servicesPath,
    items: dict.services.map((service) => ({
      name: service.titlePlain,
      pathname: getServiceRoute(locale, service.id),
      description: service.shortDesc,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* Page Header (intentionally without repeating the terminal) */}
      <section className="py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
            {dict.servicesPage.eyebrow}
          </span>
          <h1 className="font-display text-[40px] leading-[1.08] md:text-[64px] md:leading-[1.05] tracking-[-0.02em] font-medium text-bone text-balance max-w-4xl">
            {dict.servicesPage.titleStart}
            <em className="italic text-candle">{dict.servicesPage.titleEmphasis}</em>
            {dict.servicesPage.titleEnd}
          </h1>
          <p className="text-lg text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
            {dict.servicesPage.intro}
          </p>
        </div>
      </section>

      {/* Services I & II */}
      {firstHalf.map((service) => (
        <ServiceChapter key={service.id} locale={locale} service={service} />
      ))}

      {/* Framed Engraving Plate Interlude */}
      <section className="border-t border-hairline py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <EngravingPlate
                src="/images/plates/plate-services-lantern.webp"
                alt={dict.servicesPage.plate.alt}
                width={1200}
                height={675}
                aspectClass="aspect-[16/9]"
                caption={dict.servicesPage.plate.caption}
                badge={dict.servicesPage.plate.badge}
                withHalo
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delayMs={80}>
              <aside className="bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-moss shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                    {dict.servicesPage.plate.noteEyebrow}
                  </span>
                </div>
                <p className="text-base text-bone-muted leading-relaxed text-pretty">
                  {dict.servicesPage.plate.noteBody}
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services III & IV */}
      {secondHalf.map((service) => (
        <ServiceChapter key={service.id} locale={locale} service={service} />
      ))}

      {/* Closing Epilogue CTA with Wax Seal */}
      <EpilogueCta
        locale={locale}
        eyebrow={dict.servicesPage.closingEyebrow}
        sealCaption={dict.servicesPage.closingSealCaption}
        titleStart={dict.servicesPage.closingTitleStart}
        titleEmphasis={dict.servicesPage.closingTitleEmphasis}
        titleEnd={dict.servicesPage.closingTitleEnd}
        body={dict.servicesPage.closingBody}
        ctaLabel={dict.servicesPage.closingCta}
      />
    </>
  );
}
