import Script from 'next/script';
import type { ReactNode } from 'react';
import { ConversionClickTracker } from '@/components/ConversionClickTracker';
import { getDictionary, type Locale } from '@/lib/i18n';

interface DocumentShellProps {
  locale: Locale;
  children: ReactNode;
}

const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const GTM_LOADER_SCRIPT = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-WCMLJZ7P');`;

export function DocumentShell({ locale, children }: DocumentShellProps) {
  const dict = getDictionary(locale);

  return (
    <html lang={dict.htmlLang}>
      <body className="bg-surface text-bone font-body antialiased relative min-h-screen">
        {IS_PRODUCTION ? (
          <Script id="gtm-init" strategy="afterInteractive">
            {GTM_LOADER_SCRIPT}
          </Script>
        ) : null}

        <ConversionClickTracker locale={locale} />

        {/* Skip to content link for keyboard & screen-reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-candle focus:text-on-candle focus:px-4 focus:py-2.5 focus:rounded-sm focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em]"
        >
          {dict.brand.skipToContent}
        </a>

        {/* Lightweight tiled paper grain & soft ink vignette (purely decorative) */}
        <div
          className="pointer-events-none fixed inset-0 z-10 paper-grain opacity-[0.035]"
          aria-hidden="true"
        />
        <div className="pointer-events-none fixed inset-0 z-10 ink-vignette" aria-hidden="true" />

        <div className="min-h-screen flex flex-col relative z-20">{children}</div>
      </body>
    </html>
  );
}
