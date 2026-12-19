import type { Metadata } from 'next';
import { WorkDetailView } from '@/components/views/WorkDetailView';
import { buildWorkPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildWorkPageMetadata('en', 'headless-commerce');

export default function HeadlessCommerceStorefrontCasePage() {
  return <WorkDetailView locale="en" workKey="headless-commerce" />;
}
