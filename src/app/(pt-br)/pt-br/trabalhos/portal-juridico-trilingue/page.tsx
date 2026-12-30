import type { Metadata } from 'next';
import { WorkDetailView } from '@/components/views/WorkDetailView';
import { buildWorkPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildWorkPageMetadata('pt-br', 'trilingual-legal-portal');

export default function PtBrTrilingualLegalPortalCasePage() {
  return <WorkDetailView locale="pt-br" workKey="trilingual-legal-portal" />;
}
