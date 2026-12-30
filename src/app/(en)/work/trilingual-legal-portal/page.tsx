import type { Metadata } from 'next';
import { WorkDetailView } from '@/components/views/WorkDetailView';
import { buildWorkPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildWorkPageMetadata('en', 'trilingual-legal-portal');

export default function TrilingualLegalPortalCasePage() {
  return <WorkDetailView locale="en" workKey="trilingual-legal-portal" />;
}
