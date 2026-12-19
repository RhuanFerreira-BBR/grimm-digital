import type { Metadata } from 'next';
import { ServiceDetailView } from '@/components/views/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildServicePageMetadata('en', 'web');

export default function WebDevelopmentServicePage() {
  return <ServiceDetailView locale="en" serviceKey="web" />;
}
