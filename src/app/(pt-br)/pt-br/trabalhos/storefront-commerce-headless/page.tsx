import type { Metadata } from 'next';
import { WorkDetailView } from '@/components/views/WorkDetailView';
import { buildWorkPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildWorkPageMetadata('pt-br', 'headless-commerce');

export default function PtBrHeadlessCommerceStorefrontCasePage() {
  return <WorkDetailView locale="pt-br" workKey="headless-commerce" />;
}
