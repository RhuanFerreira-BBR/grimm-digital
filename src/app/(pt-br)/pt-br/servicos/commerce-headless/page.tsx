import type { Metadata } from 'next';
import { ServiceDetailView } from '@/components/views/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildServicePageMetadata('pt-br', 'headless');

export default function PtBrHeadlessCommerceServicePage() {
  return <ServiceDetailView locale="pt-br" serviceKey="headless" />;
}
