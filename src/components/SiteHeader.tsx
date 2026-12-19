'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import {
  getDictionary,
  getRoute,
  getServiceRoute,
  getWorkRoute,
  SERVICE_KEYS,
  WORK_KEYS,
  type Locale,
  type RouteKey,
} from '@/lib/i18n';
import { assetPath, CONTACT_EMAIL, STUDIO_LOCATION_SHORT } from '@/lib/site';

interface SiteHeaderProps {
  locale: Locale;
  blogTranslations: {
    enToPt: Record<string, string>;
    ptToEn: Record<string, string>;
  };
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

function buildStaticAlternateMap(): Record<string, { en: string; 'pt-br': string }> {
  const map: Record<string, { en: string; 'pt-br': string }> = {
    '/': { en: '/', 'pt-br': '/pt-br/' },
    '/pt-br/': { en: '/', 'pt-br': '/pt-br/' },
    '/services/': { en: '/services/', 'pt-br': '/pt-br/servicos/' },
    '/pt-br/servicos/': { en: '/services/', 'pt-br': '/pt-br/servicos/' },
    '/how-we-work/': { en: '/how-we-work/', 'pt-br': '/pt-br/como-trabalhamos/' },
    '/pt-br/como-trabalhamos/': { en: '/how-we-work/', 'pt-br': '/pt-br/como-trabalhamos/' },
    '/work/': { en: '/work/', 'pt-br': '/pt-br/trabalhos/' },
    '/pt-br/trabalhos/': { en: '/work/', 'pt-br': '/pt-br/trabalhos/' },
    '/blog/': { en: '/blog/', 'pt-br': '/pt-br/blog/' },
    '/pt-br/blog/': { en: '/blog/', 'pt-br': '/pt-br/blog/' },
    '/contact/': { en: '/contact/', 'pt-br': '/pt-br/contato/' },
    '/pt-br/contato/': { en: '/contact/', 'pt-br': '/pt-br/contato/' },
  };

  for (const key of SERVICE_KEYS) {
    const enPath = getServiceRoute('en', key);
    const ptPath = getServiceRoute('pt-br', key);
    map[enPath] = { en: enPath, 'pt-br': ptPath };
    map[ptPath] = { en: enPath, 'pt-br': ptPath };
  }

  for (const key of WORK_KEYS) {
    const enPath = getWorkRoute('en', key);
    const ptPath = getWorkRoute('pt-br', key);
    map[enPath] = { en: enPath, 'pt-br': ptPath };
    map[ptPath] = { en: enPath, 'pt-br': ptPath };
  }

  return map;
}

const STATIC_ALTERNATE_MAP = buildStaticAlternateMap();

function resolveAlternatePath(
  rawPathname: string,
  targetLocale: Locale,
  blogTranslations: SiteHeaderProps['blogTranslations'],
): string {
  const path = normalizePath(rawPathname);

  const mapped = STATIC_ALTERNATE_MAP[path];
  if (mapped) {
    return mapped[targetLocale];
  }

  // EN blog post -> PT-BR
  if (path.startsWith('/blog/') && path !== '/blog/') {
    if (targetLocale === 'en') return path;
    const slug = path.slice('/blog/'.length, -1);
    const ptSlug = blogTranslations.enToPt[slug];
    return ptSlug ? `/pt-br/blog/${ptSlug}/` : '/pt-br/blog/';
  }

  // PT-BR blog post -> EN
  if (path.startsWith('/pt-br/blog/') && path !== '/pt-br/blog/') {
    if (targetLocale === 'pt-br') return path;
    const slug = path.slice('/pt-br/blog/'.length, -1);
    const enSlug = blogTranslations.ptToEn[slug];
    return enSlug ? `/blog/${enSlug}/` : '/blog/';
  }

  return getRoute(targetLocale, 'home');
}

export function SiteHeader({ locale, blogTranslations }: SiteHeaderProps) {
  const dict = getDictionary(locale);
  const rawPathname = usePathname() || getRoute(locale, 'home');
  const pathname = normalizePath(rawPathname);

  const [menuOpen, setMenuOpen] = useState(false);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        openBtnRef.current?.focus();
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItems: { key: Exclude<RouteKey, 'home'>; label: string; href: string }[] = [
    { key: 'services', label: dict.nav.services, href: getRoute(locale, 'services') },
    { key: 'howWeWork', label: dict.nav.howWeWork, href: getRoute(locale, 'howWeWork') },
    { key: 'work', label: dict.nav.work, href: getRoute(locale, 'work') },
    { key: 'blog', label: dict.nav.blog, href: getRoute(locale, 'blog') },
    { key: 'contact', label: dict.nav.contact, href: getRoute(locale, 'contact') },
  ];

  const isActive = (href: string, key: RouteKey) => {
    const target = normalizePath(href);
    if (key === 'blog' || key === 'services' || key === 'work') {
      return pathname === target || pathname.startsWith(target);
    }
    return pathname === target;
  };

  const enHref = resolveAlternatePath(pathname, 'en', blogTranslations);
  const ptHref = resolveAlternatePath(pathname, 'pt-br', blogTranslations);

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-sm border-b border-hairline">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-4">
          {/* Logo: Line Seal + Wordmark SVG from reference/logo/ */}
          <Link
            href={getRoute(locale, 'home')}
            className="inline-flex items-center gap-3 min-h-[44px] py-1 shrink-0 rounded-sm"
            aria-label={`${dict.brand.name} — ${dict.nav.home}`}
          >
            <img
              src={assetPath('/logo/grimm-seal-line.svg')}
              alt=""
              aria-hidden="true"
              width={30}
              height={30}
              className="w-[30px] h-[30px] shrink-0"
            />
            <img
              src={assetPath('/logo/grimm-wordmark-dark.svg')}
              alt="GRIMM."
              width={131}
              height={20}
              className="h-[20px] w-auto block"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label={dict.nav.mainAriaLabel}
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {navItems.map((item) => {
              const active = isActive(item.href, item.key);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium tracking-[0.01em] py-2 min-h-[44px] inline-flex items-center whitespace-nowrap transition-colors duration-200 rounded-sm ${
                    active
                      ? 'text-candle underline decoration-candle/60 underline-offset-8'
                      : 'text-bone-muted hover:text-candle'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            {/* Language Switcher EN | PT (44px touch targets) */}
            <div
              role="group"
              aria-label={dict.nav.languageSwitcherLabel}
              className="inline-flex items-center border border-hairline rounded-sm bg-surface-soft p-0.5 font-mono text-xs tracking-[0.14em]"
            >
              <Link
                href={enHref}
                hrefLang="en"
                aria-current={locale === 'en' ? 'true' : undefined}
                className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] sm:min-w-[38px] px-2.5 inline-flex items-center justify-center rounded-[2px] transition-colors duration-200 ${
                  locale === 'en'
                    ? 'bg-surface-raised text-candle border border-candle/50'
                    : 'text-bone-muted hover:text-bone'
                }`}
              >
                EN
              </Link>
              <span className="text-hairline select-none px-0.5" aria-hidden="true">
                |
              </span>
              <Link
                href={ptHref}
                hrefLang="pt-BR"
                aria-current={locale === 'pt-br' ? 'true' : undefined}
                className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] sm:min-w-[38px] px-2.5 inline-flex items-center justify-center rounded-[2px] transition-colors duration-200 ${
                  locale === 'pt-br'
                    ? 'bg-surface-raised text-candle border border-candle/50'
                    : 'text-bone-muted hover:text-bone'
                }`}
              >
                PT
              </Link>
            </div>

            {/* Header CTA Button */}
            <Link
              href={getRoute(locale, 'contact')}
              className="hidden lg:inline-flex items-center justify-center min-h-[44px] px-5 py-2 bg-transparent text-bone border border-bone/30 text-sm font-medium rounded-sm transition-colors duration-200 hover:border-candle hover:text-candle shrink-0"
            >
              {dict.nav.cta}
            </Link>

            {/* Mobile Hamburger Button (44px target) */}
            <button
              ref={openBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={dict.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="md:hidden inline-flex items-center justify-center w-[44px] h-[44px] bg-surface-soft text-bone border border-hairline rounded-sm transition-colors duration-200 hover:border-candle hover:text-candle"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu (Book Table of Contents) */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label={dict.nav.mobileAriaLabel}
        className="fixed inset-0 z-50 bg-surface flex flex-col justify-between p-6"
      >
        <div className="flex items-center justify-between h-16 border-b border-hairline pb-4">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
            {dict.nav.mobileHeader}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label={dict.nav.closeMenu}
            className="inline-flex items-center justify-center w-[44px] h-[44px] bg-surface-soft text-bone border border-hairline rounded-sm transition-colors duration-200 hover:border-candle hover:text-candle"
          >
            <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label={dict.nav.mobileAriaLabel} className="flex flex-col gap-2 my-auto">
          {(
            [
              { key: 'home', label: dict.nav.mobileChapters.home },
              { key: 'services', label: dict.nav.mobileChapters.services },
              { key: 'howWeWork', label: dict.nav.mobileChapters.howWeWork },
              { key: 'work', label: dict.nav.mobileChapters.work },
              { key: 'blog', label: dict.nav.mobileChapters.blog },
              { key: 'contact', label: dict.nav.mobileChapters.contact },
            ] as const
          ).map((item) => {
            const href = getRoute(locale, item.key);
            const active = isActive(href, item.key);
            return (
              <Link
                key={item.key}
                href={href}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[52px] py-3 border-b border-hairline flex items-center justify-between font-display text-2xl transition-colors duration-200 ${
                  active ? 'text-candle' : 'text-bone hover:text-candle'
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight
                  className="w-5 h-5 text-candle shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4 flex-wrap">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-muted">
            {CONTACT_EMAIL} · {STUDIO_LOCATION_SHORT}
          </span>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em]">
            <Link
              href={enHref}
              onClick={() => setMenuOpen(false)}
              className={`min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center rounded-sm border ${
                locale === 'en'
                  ? 'border-candle text-candle bg-surface-raised'
                  : 'border-hairline text-bone-muted'
              }`}
            >
              EN
            </Link>
            <Link
              href={ptHref}
              onClick={() => setMenuOpen(false)}
              className={`min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center rounded-sm border ${
                locale === 'pt-br'
                  ? 'border-candle text-candle bg-surface-raised'
                  : 'border-hairline text-bone-muted'
              }`}
            >
              PT
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
