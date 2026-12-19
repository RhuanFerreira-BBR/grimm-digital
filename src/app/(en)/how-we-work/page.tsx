import type { Metadata } from 'next';
import { HowWeWorkView } from '@/components/views/HowWeWorkView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('en', 'howWeWork');

export default function HowWeWorkPage() {
  return <HowWeWorkView locale="en" />;
}
