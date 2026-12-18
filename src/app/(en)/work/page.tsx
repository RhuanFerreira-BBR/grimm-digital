import type { Metadata } from 'next';
import { WorkView } from '@/components/views/WorkView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('en', 'work');

export default function WorkPage() {
  return <WorkView locale="en" />;
}
