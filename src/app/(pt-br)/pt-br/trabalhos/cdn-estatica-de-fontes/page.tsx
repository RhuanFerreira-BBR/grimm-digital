import type { Metadata } from 'next';
import { WorkDetailView } from '@/components/views/WorkDetailView';
import { buildWorkPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildWorkPageMetadata('pt-br', 'static-font-cdn');

export default function PtBrStaticFontCdnCasePage() {
  return <WorkDetailView locale="pt-br" workKey="static-font-cdn" />;
}
