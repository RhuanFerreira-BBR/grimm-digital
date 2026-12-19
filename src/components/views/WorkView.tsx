import { EpilogueCta } from '@/components/EpilogueCta';
import { WorkCatalog } from '@/components/WorkCatalog';
import { getDictionary, type Locale } from '@/lib/i18n';

interface WorkViewProps {
  locale: Locale;
}

export function WorkView({ locale }: WorkViewProps) {
  const dict = getDictionary(locale);

  return (
    <>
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
