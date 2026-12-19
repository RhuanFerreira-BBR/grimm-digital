import type { Metadata } from 'next';
import { ServiceDetailView } from '@/components/views/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildServicePageMetadata('pt-br', 'web');

export default function PtBrWebDevelopmentServicePage() {
  return <ServiceDetailView locale="pt-br" serviceKey="web" />;
}
