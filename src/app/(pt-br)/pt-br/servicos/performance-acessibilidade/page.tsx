import type { Metadata } from 'next';
import { ServiceDetailView } from '@/components/views/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildServicePageMetadata('pt-br', 'performance');

export default function PtBrPerformanceAccessibilityServicePage() {
  return <ServiceDetailView locale="pt-br" serviceKey="performance" />;
}
