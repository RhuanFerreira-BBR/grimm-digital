import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { DecorativeTerminal } from '@/components/DecorativeTerminal';
import { getDictionary, getRoute, type Locale } from '@/lib/i18n';
import { buildBreadcrumbListJsonLd, buildContactPageJsonLd } from '@/lib/seo';
import { assetPath, CONTACT_EMAIL, FOUNDER, WHATSAPP_DISPLAY, WHATSAPP_HREF } from '@/lib/site';

interface ContactViewProps {
  locale: Locale;
}

export function ContactView({ locale }: ContactViewProps) {
  const dict = getDictionary(locale);
  const howWeWorkRoute = getRoute(locale, 'howWeWork');
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.contact, pathname: getRoute(locale, 'contact') },
  ]);
  const contactPageJsonLd = buildContactPageJsonLd(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
      <section className="py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Wax Seal + Studio Info + Direct Channels + Terminal */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="inline-flex items-center gap-6">
              <div className="relative shrink-0">
                <div
                  className="pointer-events-none absolute -inset-3 candle-halo-soft candle-flame-flicker rounded-full"
                  aria-hidden="true"
                />
                <img
                  src={assetPath('/logo/grimm-seal-wax.svg')}
                  alt=""
                  aria-hidden="true"
                  width={80}
                  height={80}
                  className="relative w-20 h-20 wax-seal-shadow"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {dict.contactPage.eyebrow}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
                  {dict.contactPage.locationLabel}
                </span>
              </div>
            </div>

            <h1 className="font-display text-[40px] leading-[1.08] md:text-[52px] md:leading-[1.06] tracking-[-0.02em] font-medium text-bone text-balance">
              {dict.contactPage.titleStart}
              <em className="italic text-candle">{dict.contactPage.titleEmphasis}</em>
              {dict.contactPage.titleEnd}
            </h1>

            <p className="text-lg text-bone-muted max-w-[60ch] leading-relaxed text-pretty">
              {dict.contactPage.intro}
            </p>

            <div className="bg-surface-soft border border-hairline rounded-md p-6 flex flex-col gap-2 font-mono text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-moss shrink-0" aria-hidden="true" />
                <span className="text-bone-muted uppercase text-xs tracking-[0.14em]">
                  {dict.contactPage.directChannelsLabel}
                </span>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                data-track-location="contact_page"
                className="text-bone hover:text-candle transition-colors duration-200 w-fit min-h-[44px] inline-flex items-center"
              >
                {CONTACT_EMAIL}
              </a>
              {WHATSAPP_HREF && (
                <a
                  href={WHATSAPP_HREF}
                  data-track-location="contact_page"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] text-xs uppercase tracking-[0.12em] text-bone-muted hover:text-candle transition-colors duration-200 w-fit"
                >
                  <MessageCircle
                    className="w-4 h-4 text-moss shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>
                    {dict.contactPage.whatsappLabel}: {WHATSAPP_DISPLAY}
                  </span>
                </a>
              )}
              <span className="text-bone-subtle text-xs uppercase tracking-[0.14em]">
                {dict.footer.domainsNote} · {dict.contactPage.locationLabel}
              </span>
            </div>

            <DecorativeTerminal
              compact
              command={dict.contactPage.terminal.command}
              prompt={dict.contactPage.terminal.status}
            />
          </div>

          {/* Right Column: Focused Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm locale={locale} showChapterSelect rows={5} placement="contact_page" />
          </div>
        </div>
      </section>

      {/* Practical Guide & Direct Engineering Context */}
      <section className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {dict.contactPage.guideEyebrow}
              </span>
              <h2 className="font-headline text-[30px] leading-[1.12] md:text-[40px] md:leading-[1.1] font-medium text-bone max-w-2xl">
                {dict.contactPage.guideTitle}
              </h2>
            </div>

            <Link
              href={howWeWorkRoute}
              className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-bone hover:text-candle transition-colors duration-200 w-fit shrink-0"
            >
              <span className="border-b border-hairline group-hover:border-candle pb-0.5 transition-colors duration-200">
                {dict.contactPage.howWeWorkLinkLabel}
              </span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.contactPage.guideCards.map((card) => (
              <div
                key={card.number}
                className="bg-surface-soft border border-hairline rounded-md p-6 flex flex-col gap-3"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {card.number}
                </span>
                <h3 className="font-headline text-2xl leading-snug font-medium text-bone">
                  {card.title}
                </h3>
                <p className="text-sm text-bone-muted leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
            <span>
              {FOUNDER.name} — {FOUNDER.jobTitle[locale]}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={FOUNDER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bone-muted hover:text-candle transition-colors duration-200 underline decoration-hairline hover:decoration-candle underline-offset-4"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={FOUNDER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bone-muted hover:text-candle transition-colors duration-200 underline decoration-hairline hover:decoration-candle underline-offset-4"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
