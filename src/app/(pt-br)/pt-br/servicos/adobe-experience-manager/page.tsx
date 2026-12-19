import type { Metadata } from 'next';
import { ServiceDetailView } from '@/components/views/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildServicePageMetadata('pt-br', 'aem');

export default function PtBrAdobeExperienceManagerServicePage() {
  return <ServiceDetailView locale="pt-br" serviceKey="aem" />;
}
