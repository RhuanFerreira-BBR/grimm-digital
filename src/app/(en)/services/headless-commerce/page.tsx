import type { Metadata } from 'next';
import { ServiceDetailView } from '@/components/views/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildServicePageMetadata('en', 'headless');

export default function HeadlessCommerceServicePage() {
  return <ServiceDetailView locale="en" serviceKey="headless" />;
}
