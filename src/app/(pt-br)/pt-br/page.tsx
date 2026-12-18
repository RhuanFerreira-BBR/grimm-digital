import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('pt-br', 'home');

export default function PtBrHomePage() {
  return <HomeView locale="pt-br" />;
}
