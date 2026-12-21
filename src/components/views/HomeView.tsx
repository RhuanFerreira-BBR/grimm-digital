import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { DecorativeTerminal } from '@/components/DecorativeTerminal';
import { EngravingPlate } from '@/components/EngravingPlate';
import { Reveal } from '@/components/Reveal';
import { getDictionary, getRoute, getServiceRoute, getWorkRoute, type Locale } from '@/lib/i18n';
import { buildFounderJsonLd, buildOrganizationJsonLd, buildWebSiteJsonLd } from '@/lib/seo';
import { assetPath, CONTACT_EMAIL } from '@/lib/site';

interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  const dict = getDictionary(locale);
  const servicesRoute = getRoute(locale, 'services');
  const workRoute = getRoute(locale, 'work');
  const contactRoute = getRoute(locale, 'contact');

  const organizationLd = buildOrganizationJsonLd(locale);
  const founderLd = buildFounderJsonLd(locale);
  const websiteLd = buildWebSiteJsonLd(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />

      {/* HERO: Dark Editorial Tale + Terminal */}
      <section className="py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {dict.home.prologueEyebrow}
              </span>
              <span className="h-px flex-1 max-w-[64px] bg-hairline" aria-hidden="true" />
            </div>

            <h1 className="font-display text-[42px] leading-[1.06] md:text-[72px] md:leading-[1.05] tracking-[-0.02em] font-medium text-bone text-balance">
              {dict.home.headlineStart}
              <em className="italic text-candle">{dict.home.headlineEmphasis}</em>
              {dict.home.headlineEnd}
            </h1>

            <p className="text-lg text-bone-muted max-w-[62ch] leading-relaxed text-pretty">
              {dict.home.subcopy}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <Link
                href={contactRoute}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-candle text-on-candle text-sm font-medium rounded-sm transition-colors duration-200 hover:bg-candle-bright"
              >
                <span>{dict.home.primaryCta}</span>
              </Link>

              <a
                href="#chapters"
                className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-bone hover:text-candle transition-colors duration-200 rounded-sm"
              >
                <span className="border-b border-hairline group-hover:border-candle pb-0.5 transition-colors duration-200">
                  {dict.home.secondaryCta}
                </span>
                <ArrowRight
                  className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </div>

            <DecorativeTerminal
              title={dict.home.terminal.title}
              command={dict.home.terminal.command}
              output={dict.home.terminal.output}
              prompt={dict.home.terminal.prompt}
              className="mt-2 max-w-xl"
            />
          </div>

          {/* Right Column: Framed Antique Bookplate with faint Candle Halo */}
          <div className="lg:col-span-5">
            <EngravingPlate
              src="/images/plates/plate-tower-forest.webp"
              alt={dict.home.heroPlate.alt}
              width={640}
              height={853}
              aspectClass="aspect-[3/4]"
              caption={dict.home.heroPlate.caption}
              badge={dict.home.heroPlate.badge}
              priority
              withHalo
            />
          </div>
        </div>
      </section>

      {/* CHAPTER I: SERVICES (Book Table of Contents -> individual service pages) */}
      <section id="chapters" className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {dict.home.chapterServices.eyebrow}
                </span>
                <h2 className="font-headline text-[30px] leading-[1.12] md:text-[48px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone text-balance">
                  {dict.home.chapterServices.titleStart}
                  <em className="italic text-candle">{dict.home.chapterServices.titleEmphasis}</em>
                  {dict.home.chapterServices.titleEnd}
                </h2>
              </div>
              <p className="text-base text-bone-muted max-w-md text-pretty leading-relaxed">
                {dict.home.chapterServices.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="border-t border-hairline">
            {dict.services.map((service) => (
              <Link
                key={service.id}
                href={getServiceRoute(locale, service.id)}
                className="group py-6 border-b border-hairline grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors duration-200 hover:bg-surface-soft px-4 -mx-4 rounded-sm"
              >
                <div className="md:col-span-1">
                  <span className="font-mono text-xs tracking-[0.14em] text-candle">
                    {service.roman}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-headline text-2xl leading-snug font-medium text-bone group-hover:text-candle transition-colors duration-200">
                    {service.titlePlain}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-base text-bone-muted leading-relaxed">{service.shortDesc}</p>
                </div>
                <div className="md:col-span-2 flex items-center md:justify-end gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
                    {service.tag}
                  </span>
                  <ArrowRight
                    className="w-[18px] h-[18px] text-bone-subtle group-hover:text-candle group-hover:translate-x-1 transition-all duration-200 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              href={servicesRoute}
              className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-bone hover:text-candle transition-colors duration-200"
            >
              <span className="border-b border-hairline group-hover:border-candle pb-0.5 transition-colors duration-200">
                {dict.home.chapterServices.viewAllCta}
              </span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* CHAPTER II: CRAFT, ABOUT GRIMM & STACK */}
      <section id="craft" className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Plate II + About Grimm */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Reveal>
              <EngravingPlate
                src="/images/plates/plate-key-candle.webp"
                alt={dict.home.chapterCraft.plateAlt}
                width={880}
                height={660}
                aspectClass="aspect-[4/3]"
                caption={dict.home.chapterCraft.plateCaption}
                badge={dict.home.chapterCraft.plateBadge}
              />
            </Reveal>

            <Reveal delayMs={80}>
              <aside className="bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-moss shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                    {dict.home.chapterCraft.aboutLabel}
                  </span>
                </div>
                <p className="text-base text-bone-muted leading-relaxed text-pretty">
                  {dict.home.chapterCraft.aboutBody}
                </p>
              </aside>
            </Reveal>
          </div>

          {/* Right Column: Drop Cap Editorial + 4 Stack Cards */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <Reveal>
              <div className="flex flex-col gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {dict.home.chapterCraft.eyebrow}
                </span>
                <h2 className="font-headline text-[30px] leading-[1.12] md:text-[48px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone text-balance">
                  {dict.home.chapterCraft.titleStart}
                  <em className="italic text-candle">{dict.home.chapterCraft.titleEmphasis}</em>
                  {dict.home.chapterCraft.titleEnd}
                </h2>
                <p className="drop-cap text-lg text-bone-muted max-w-[65ch] leading-relaxed text-pretty">
                  {dict.home.chapterCraft.introDropCap}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {dict.home.chapterCraft.stackCards.map((card) => (
                <article
                  key={card.number}
                  className="bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-2.5 transition-all duration-200 hover:border-bone/30 hover:-translate-y-0.5"
                >
                  <header className="flex flex-col gap-1">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                      {card.number}
                    </span>
                    <h3 className="font-headline text-2xl leading-snug font-medium text-bone">
                      {card.title}
                    </h3>
                  </header>
                  <p className="text-base text-bone-muted leading-relaxed">{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER III: METHOD IN FOUR ACTS */}
      <section id="method" className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col gap-2 mb-10">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {dict.home.chapterMethod.eyebrow}
              </span>
              <h2 className="font-headline text-[30px] leading-[1.12] md:text-[48px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone text-balance">
                {dict.home.chapterMethod.titleStart}
                <em className="italic text-candle">{dict.home.chapterMethod.titleEmphasis}</em>
                {dict.home.chapterMethod.titleEnd}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {dict.home.chapterMethod.acts.map((act) => (
              <article
                key={act.act}
                className="bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-4 h-full transition-all duration-200 hover:border-bone/30 hover:-translate-y-0.5"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {act.act}
                </span>
                <h3 className="font-headline text-2xl leading-snug font-medium text-bone">
                  {act.title}
                </h3>
                <p className="text-base text-bone-muted leading-relaxed">{act.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER IV: SELECTED WORK */}
      <section id="work" className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {dict.home.chapterWork.eyebrow}
                </span>
                <h2 className="font-headline text-[30px] leading-[1.12] md:text-[48px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone text-balance">
                  {dict.home.chapterWork.titleStart}
                  <em className="italic text-candle">{dict.home.chapterWork.titleEmphasis}</em>
                  {dict.home.chapterWork.titleEnd}
                </h2>
              </div>
              <p className="text-base text-bone-muted max-w-md text-pretty leading-relaxed">
                {dict.home.chapterWork.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {dict.workCases.map((work) => (
              <Link
                key={work.id}
                href={getWorkRoute(locale, work.id)}
                className="group bg-surface-soft border border-hairline rounded-md p-2 flex flex-col gap-4 h-full transition-all duration-200 hover:border-candle/50 hover:-translate-y-0.5"
              >
                <div className="border border-hairline rounded-sm overflow-hidden bg-surface">
                  <img
                    src={assetPath(work.image)}
                    alt={work.imageAlt}
                    width={880}
                    height={660}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover block"
                  />
                </div>
                <div className="px-2 pb-4 flex flex-col gap-2.5 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                      {work.shortEyebrow}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] bg-moss text-on-moss px-2 py-0.5 rounded-sm shrink-0 whitespace-nowrap">
                      {work.fig}
                    </span>
                  </div>
                  <h3 className="font-headline text-2xl leading-snug font-medium text-bone group-hover:text-candle transition-colors duration-200">
                    {work.title}
                  </h3>
                  <p className="text-base text-bone-muted leading-relaxed">{work.summary}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              href={workRoute}
              className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-bone hover:text-candle transition-colors duration-200"
            >
              <span className="border-b border-hairline group-hover:border-candle pb-0.5 transition-colors duration-200">
                {dict.home.chapterWork.viewAllCta}
              </span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* EPILOGUE: CONTACT WITH WAX SEAL */}
      <section id="contact" className="border-t border-hairline py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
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
                  loading="lazy"
                  className="relative w-20 h-20 wax-seal-shadow"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                  {dict.home.epilogue.eyebrow}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-subtle">
                  {dict.home.epilogue.sealCaption}
                </span>
              </div>
            </div>

            <h2 className="font-headline text-[30px] leading-[1.12] md:text-[48px] md:leading-[1.08] tracking-[-0.015em] font-medium text-bone text-balance">
              {dict.home.epilogue.titleStart}
              <em className="italic text-candle">{dict.home.epilogue.titleEmphasis}</em>
              {dict.home.epilogue.titleEnd}
            </h2>

            <p className="text-lg text-bone-muted max-w-[60ch] leading-relaxed text-pretty">
              {dict.home.epilogue.body}
            </p>

            <div className="pt-2 flex flex-col gap-1 font-mono text-xs tracking-[0.12em] text-bone-muted">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                data-track-location="home_epilogue"
                className="text-sm text-bone hover:text-candle transition-colors duration-200 w-fit min-h-[44px] inline-flex items-center"
              >
                {CONTACT_EMAIL}
              </a>
              <span className="text-bone-subtle uppercase">{dict.footer.domainsNote}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ContactForm
              locale={locale}
              showChapterSelect={false}
              rows={3}
              placement="home_epilogue"
            />
          </div>
        </div>
      </section>
    </>
  );
}
