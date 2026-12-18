import type { Metadata } from 'next';
import { ServicesView } from '@/components/views/ServicesView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('pt-br', 'services');

export default function PtBrServicesPage() {
  return <ServicesView locale="pt-br" />;
}
