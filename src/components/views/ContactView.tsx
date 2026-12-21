import { MessageCircle } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { DecorativeTerminal } from '@/components/DecorativeTerminal';
import { getDictionary, getRoute, type Locale } from '@/lib/i18n';
import { buildBreadcrumbListJsonLd } from '@/lib/seo';
import { assetPath, CONTACT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_HREF } from '@/lib/site';

interface ContactViewProps {
  locale: Locale;
}

export function ContactView({ locale }: ContactViewProps) {
  const dict = getDictionary(locale);
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.contact, pathname: getRoute(locale, 'contact') },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
                className="text-bone hover:text-candle transition-colors duration-200 w-fit min-h-[44px] inline-flex items-center"
              >
                {CONTACT_EMAIL}
              </a>
              {WHATSAPP_HREF && (
                <a
                  href={WHATSAPP_HREF}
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
            <ContactForm locale={locale} showChapterSelect rows={5} />
          </div>
        </div>
      </section>
    </>
  );
}
