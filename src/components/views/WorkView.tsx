import { EpilogueCta } from '@/components/EpilogueCta';
import { WorkCatalog } from '@/components/WorkCatalog';
import { getDictionary, getRoute, getWorkRoute, type Locale } from '@/lib/i18n';
import { buildBreadcrumbListJsonLd, buildCollectionPageJsonLd } from '@/lib/seo';

interface WorkViewProps {
  locale: Locale;
}

export function WorkView({ locale }: WorkViewProps) {
  const dict = getDictionary(locale);
  const workPath = getRoute(locale, 'work');
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.work, pathname: workPath },
  ]);
  const collectionJsonLd = buildCollectionPageJsonLd({
    locale,
    name: dict.meta.work.title,
    description: dict.meta.work.description,
    pathname: workPath,
    items: dict.workCases.map((work) => ({
      name: work.title,
      pathname: getWorkRoute(locale, work.id),
      description: work.summary,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <WorkCatalog dict={dict} />

      <EpilogueCta
        locale={locale}
        eyebrow={dict.workPage.closingEyebrow}
        sealCaption={dict.workPage.closingSealCaption}
        titleStart={dict.workPage.closingTitleStart}
        titleEmphasis={dict.workPage.closingTitleEmphasis}
        titleEnd={dict.workPage.closingTitleEnd}
        body={dict.workPage.closingBody}
        ctaLabel={dict.workPage.closingCta}
      />
    </>
  );
}
