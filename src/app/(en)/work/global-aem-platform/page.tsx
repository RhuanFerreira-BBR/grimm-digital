import type { Metadata } from 'next';
import { WorkDetailView } from '@/components/views/WorkDetailView';
import { buildWorkPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildWorkPageMetadata('en', 'aem-platform');

export default function GlobalAemPlatformCasePage() {
  return <WorkDetailView locale="en" workKey="aem-platform" />;
}
