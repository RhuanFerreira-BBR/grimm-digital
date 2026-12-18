import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('en', 'home');

export default function HomePage() {
  return <HomeView locale="en" />;
}
