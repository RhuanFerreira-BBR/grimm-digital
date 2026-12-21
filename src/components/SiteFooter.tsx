import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { getDictionary, getRoute, type Locale } from '@/lib/i18n';
import {
  assetPath,
  COMPANY_PROFILES,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_HREF,
} from '@/lib/site';

interface SiteFooterProps {
  locale: Locale;
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const dict = getDictionary(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline py-12 bg-surface">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand lockup + wax seal */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src={assetPath('/logo/grimm-seal-wax.svg')}
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="w-8 h-8 shrink-0"
                loading="lazy"
              />
              <img
                src={assetPath('/logo/grimm-wordmark-dark.svg')}
                alt="GRIMM."
                width={118}
                height={18}
                className="h-[18px] w-auto block"
                loading="lazy"
              />
              <span className="w-1.5 h-1.5 rounded-full bg-wax" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
                grimmdev.com
              </span>
            </div>
            <p className="text-sm text-bone-muted max-w-sm leading-relaxed">
              {dict.brand.tagline} {dict.footer.location}.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {dict.footer.navigationTitle}
            </span>
            <ul className="flex flex-col">
              {(
                [
                  { key: 'services', label: dict.nav.services },
                  { key: 'howWeWork', label: dict.nav.howWeWork },
                  { key: 'work', label: dict.nav.work },
                  { key: 'blog', label: dict.nav.blog },
                  { key: 'contact', label: dict.nav.contact },
                ] as const
              ).map((item) => (
                <li key={item.key}>
                  <Link
                    href={getRoute(locale, item.key)}
                    className="inline-flex items-center min-h-[44px] text-sm text-bone-muted hover:text-candle transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {dict.footer.contactTitle}
            </span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center min-h-[44px] font-mono text-sm text-bone hover:text-candle transition-colors duration-200 w-fit"
            >
              {CONTACT_EMAIL}
            </a>
            {WHATSAPP_HREF && (
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-[0.12em] text-bone-muted hover:text-candle transition-colors duration-200 w-fit"
              >
                <MessageCircle
                  className="w-4 h-4 text-moss shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>
                  {dict.footer.whatsappLabel}: {WHATSAPP_DISPLAY}
                </span>
              </a>
            )}
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle pt-1">
              {dict.footer.domainsNote}
            </span>
            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs uppercase tracking-[0.14em]">
              <a
                href={COMPANY_PROFILES.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-bone-muted hover:text-candle transition-colors duration-200 underline decoration-hairline hover:decoration-candle underline-offset-4"
              >
                LinkedIn
              </a>
              <a
                href={COMPANY_PROFILES.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-bone-muted hover:text-candle transition-colors duration-200 underline decoration-hairline hover:decoration-candle underline-offset-4"
              >
                GitHub
              </a>
              <a
                href={COMPANY_PROFILES.clutch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-bone-muted hover:text-candle transition-colors duration-200 underline decoration-hairline hover:decoration-candle underline-offset-4"
              >
                Clutch
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-bone-muted">
            © {year} {dict.brand.footerSignature}
          </p>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
            {dict.footer.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
