import type { Metadata } from 'next';
import { HowWeWorkView } from '@/components/views/HowWeWorkView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('pt-br', 'howWeWork');

export default function PtBrHowWeWorkPage() {
  return <HowWeWorkView locale="pt-br" />;
}
