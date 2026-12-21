import { EpilogueCta } from '@/components/EpilogueCta';
import { WorkCatalog } from '@/components/WorkCatalog';
import { getDictionary, getRoute, type Locale } from '@/lib/i18n';
import { buildBreadcrumbListJsonLd } from '@/lib/seo';

interface WorkViewProps {
  locale: Locale;
}

export function WorkView({ locale }: WorkViewProps) {
  const dict = getDictionary(locale);
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: dict.nav.home, pathname: getRoute(locale, 'home') },
    { name: dict.nav.work, pathname: getRoute(locale, 'work') },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
