import type { ReactNode } from 'react';
import Script from 'next/script';
import { getDictionary, type Locale } from '@/lib/i18n';
import { PLAUSIBLE_DOMAIN } from '@/lib/site';

interface DocumentShellProps {
  locale: Locale;
  children: ReactNode;
}

export function DocumentShell({ locale, children }: DocumentShellProps) {
  const dict = getDictionary(locale);

  return (
    <html lang={dict.htmlLang}>
      <body className="bg-surface text-bone font-body antialiased relative min-h-screen">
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

        {PLAUSIBLE_DOMAIN ? (
          <Script
            defer
            data-domain={PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
