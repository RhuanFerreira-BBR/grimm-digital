import type { Metadata } from 'next';
import { WorkView } from '@/components/views/WorkView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('pt-br', 'work');

export default function PtBrWorkPage() {
  return <WorkView locale="pt-br" />;
}
