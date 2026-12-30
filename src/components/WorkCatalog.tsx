'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { getWorkRoute, type Dictionary, type WorkCategory } from '@/lib/i18n';
import { EngravingPlate } from './EngravingPlate';

interface WorkCatalogProps {
  dict: Dictionary;
}

const FILTER_ORDER: WorkCategory[] = ['all', 'aem', 'headless', 'web', 'performance'];

export function WorkCatalog({ dict }: WorkCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<WorkCategory>('all');

  const visibleCases =
    activeFilter === 'all'
      ? dict.workCases
      : dict.workCases.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* Page Header + Filter Bar */}
      <section className="py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
              {dict.workPage.eyebrow}
            </span>
            <h1 className="font-display text-[40px] leading-[1.08] md:text-[64px] md:leading-[1.05] tracking-[-0.02em] font-medium text-bone text-balance">
              {dict.workPage.titleStart}
              <em className="italic text-candle">{dict.workPage.titleEmphasis}</em>
              {dict.workPage.titleEnd}
            </h1>
            <p className="text-lg text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
              {dict.workPage.intro}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={dict.workPage.filterAriaLabel}
          >
            {FILTER_ORDER.map((category) => {
              const selected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(category)}
                  className={`min-h-[44px] px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] rounded-sm border transition-colors duration-200 cursor-pointer ${
                    selected
                      ? 'bg-surface-raised border-candle text-candle'
                      : 'bg-surface-soft border-hairline text-bone-muted hover:border-bone/40 hover:text-bone'
                  }`}
                >
                  {dict.workPage.filters[category]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      {visibleCases.length === 0 ? (
        <section className="border-t border-hairline py-16">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12">
            <p className="text-bone-muted font-mono text-sm">{dict.workPage.emptyState}</p>
          </div>
        </section>
      ) : (
        visibleCases.map((work, index) => {
          const caseHref = getWorkRoute(dict.locale, work.id);

          return (
            <section key={work.id} id={work.id} className="border-t border-hairline py-12 md:py-24">
              <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5">
                  <Link href={caseHref} className="block rounded-md">
                    <EngravingPlate
                      src={work.image}
                      alt={work.imageAlt}
                      width={880}
                      height={660}
                      aspectClass="aspect-[4/3]"
                      caption={work.plateCaption}
                      badge={work.fig}
                      priority={index === 0}
                    />
                  </Link>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-6">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                    {work.eyebrow}
                  </span>
                  <h2 className="font-headline text-[28px] leading-[1.15] md:text-[44px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone">
                    <Link
                      href={caseHref}
                      className="hover:text-candle transition-colors duration-200"
                    >
                      {work.title}
                    </Link>
                  </h2>

                  {/* Architecture block */}
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
                      {dict.workPage.labels.architecture}
                    </span>
                    <p className="text-lg text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
                      {work.architecture}
                    </p>
                  </div>

                  {/* Problem & Stack cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="bg-surface-soft border border-hairline rounded-md p-6">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle block mb-2">
                        {dict.workPage.labels.problem}
                      </span>
                      <p className="text-sm text-bone-muted leading-relaxed">{work.problem}</p>
                    </div>
                    <div className="bg-surface-soft border border-hairline rounded-md p-6">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle block mb-2">
                        {dict.workPage.labels.stack}
                      </span>
                      <p className="text-sm text-bone-muted leading-relaxed">{work.stack}</p>
                    </div>
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-6">
                    <Link
                      href={caseHref}
                      className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-bone hover:text-candle transition-colors duration-200 w-fit"
                    >
                      <span className="border-b border-hairline group-hover:border-candle pb-0.5 transition-colors duration-200">
                        {dict.workPage.labels.readCaseCta}: {work.title}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Link>

                    {work.liveUrl && (
                      <a
                        href={work.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-[0.14em] text-candle hover:text-candle-bright transition-colors duration-200 w-fit"
                      >
                        <span className="border-b border-candle/50 group-hover:border-candle pb-0.5 transition-colors duration-200">
                          {dict.workPage.labels.liveSiteCta}
                        </span>
                        <ExternalLink
                          className="w-3.5 h-3.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })
      )}
    </>
  );
}
