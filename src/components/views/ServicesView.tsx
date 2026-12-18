import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EngravingPlate } from '@/components/EngravingPlate';
import { Reveal } from '@/components/Reveal';
import { getDictionary, getRoute, type Locale, type ServiceItem } from '@/lib/i18n';

interface ServicesViewProps {
  locale: Locale;
}

function ServiceChapter({ service }: { service: ServiceItem }) {
  return (
    <section id={service.id} className="border-t border-hairline py-12 md:py-24 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
            {service.eyebrow}
          </span>
          <h2 className="font-headline text-[30px] leading-[1.12] md:text-[44px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone text-balance">
            {service.titlePrefix}
            <em className="italic text-candle">{service.titleEmphasis}</em>
          </h2>
          <span className="font-mono text-xs uppercase tracking-[0.14em] bg-moss text-on-moss px-2.5 py-1 rounded-sm w-fit mt-1">
            {service.badge}
          </span>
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
  const contactRoute = getRoute(locale, 'contact');
  const firstHalf = dict.services.slice(0, 2);
  const secondHalf = dict.services.slice(2);

  return (
    <>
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
        <ServiceChapter key={service.id} service={service} />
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
        <ServiceChapter key={service.id} service={service} />
      ))}

      {/* Closing CTA */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {dict.servicesPage.closingEyebrow}
            </span>
            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[44px] md:leading-[1.08] font-medium text-bone">
              {dict.servicesPage.closingTitle}
            </h2>
          </div>

          <Link
            href={contactRoute}
            className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-candle text-on-candle text-sm font-medium rounded-sm transition-colors duration-200 hover:bg-candle-bright shrink-0"
          >
            <span>{dict.servicesPage.closingCta}</span>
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
