import type { Metadata } from 'next';
import { ServicesView } from '@/components/views/ServicesView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('en', 'services');

export default function ServicesPage() {
  return <ServicesView locale="en" />;
}
