import type { Metadata } from 'next';
import { ServiceDetailView } from '@/components/views/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildServicePageMetadata('en', 'performance');

export default function PerformanceAccessibilityServicePage() {
  return <ServiceDetailView locale="en" serviceKey="performance" />;
}
