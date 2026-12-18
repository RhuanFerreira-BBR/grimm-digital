import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import './globals.css';
import { SiteLayout } from '@/components/SiteLayout';

export default function NotFoundPage() {
  return (
    <SiteLayout locale="en">
      <section className="py-24 md:py-36">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-6 items-start">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
            404 // PAGE NOT FOUND
          </span>
          <h1 className="font-display text-[40px] leading-[1.08] md:text-[64px] md:leading-[1.05] font-medium text-bone text-balance">
            A missing <em className="italic text-candle">chapter</em>.
          </h1>
          <p className="text-lg text-bone-muted max-w-[58ch] leading-relaxed">
            The page you requested does not exist in this edition. Return to the prologue or switch
            to the Portuguese edition.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 bg-candle text-on-candle text-sm font-medium rounded-sm hover:bg-candle-bright transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Back to Home (EN)</span>
            </Link>
            <Link
              href="/pt-br/"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 bg-transparent text-bone border border-bone/30 text-sm font-medium rounded-sm hover:border-candle hover:text-candle transition-colors duration-200"
            >
              <span>Ir para Início (PT-BR)</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
