'use client';

import { useEffect } from 'react';
import {
  trackContactClick,
  trackOutboundProfileClick,
  type ProfileNetwork,
  type ProfileScope,
} from '@/lib/analytics';
import type { Locale } from '@/lib/i18n';

interface ConversionClickTrackerProps {
  locale: Locale;
}

function resolveLocation(anchor: HTMLAnchorElement): string {
  const explicit = anchor.getAttribute('data-track-location');
  if (explicit) return explicit;
  if (anchor.closest('footer')) return 'footer';
  if (anchor.closest('header')) return 'header';
  return 'page_body';
}

function classifyProfile(href: string): { network: ProfileNetwork; scope: ProfileScope } | null {
  if (href.includes('linkedin.com/company/grimmdev')) {
    return { network: 'linkedin', scope: 'company' };
  }
  if (href.includes('linkedin.com/in/')) {
    return { network: 'linkedin', scope: 'founder' };
  }
  if (href.includes('github.com/grimmdevbr')) {
    return { network: 'github', scope: 'company' };
  }
  if (href.includes('github.com/')) {
    return { network: 'github', scope: 'founder' };
  }
  if (href.includes('clutch.co/profile/grimm')) {
    return { network: 'clutch', scope: 'company' };
  }
  return null;
}

/**
 * Single delegated click listener mounted once in DocumentShell so all direct
 * contact (mailto / WhatsApp) and official profile links push clean, PII-free
 * GTM dataLayer events without converting Server Components into Client Components.
 */
export function ConversionClickTracker({ locale }: ConversionClickTrackerProps) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute('href') ?? '';
      if (!href) return;

      const location = resolveLocation(anchor);

      if (href.startsWith('mailto:')) {
        trackContactClick({ locale, channel: 'email', location });
        return;
      }

      if (href.startsWith('https://wa.me/')) {
        trackContactClick({ locale, channel: 'whatsapp', location });
        return;
      }

      const profile = classifyProfile(href);
      if (profile) {
        trackOutboundProfileClick({
          locale,
          network: profile.network,
          scope: profile.scope,
          location,
        });
      }
    };

    document.addEventListener('click', onClick, { passive: true });
    return () => document.removeEventListener('click', onClick);
  }, [locale]);

  return null;
}
