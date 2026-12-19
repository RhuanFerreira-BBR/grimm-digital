import type { Metadata } from 'next';
import { ServiceDetailView } from '@/components/views/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildServicePageMetadata('en', 'aem');

export default function AdobeExperienceManagerServicePage() {
  return <ServiceDetailView locale="en" serviceKey="aem" />;
}
