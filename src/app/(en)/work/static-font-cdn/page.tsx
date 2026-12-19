import type { Metadata } from 'next';
import { WorkDetailView } from '@/components/views/WorkDetailView';
import { buildWorkPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildWorkPageMetadata('en', 'static-font-cdn');

export default function StaticFontCdnCasePage() {
  return <WorkDetailView locale="en" workKey="static-font-cdn" />;
}
