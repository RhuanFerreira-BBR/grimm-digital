import type { Metadata } from 'next';
import { WorkDetailView } from '@/components/views/WorkDetailView';
import { buildWorkPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildWorkPageMetadata('pt-br', 'aem-platform');

export default function PtBrGlobalAemPlatformCasePage() {
  return <WorkDetailView locale="pt-br" workKey="aem-platform" />;
}
