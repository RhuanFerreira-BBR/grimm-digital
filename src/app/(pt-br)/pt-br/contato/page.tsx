import type { Metadata } from 'next';
import { ContactView } from '@/components/views/ContactView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('pt-br', 'contact');

export default function PtBrContactPage() {
  return <ContactView locale="pt-br" />;
}
