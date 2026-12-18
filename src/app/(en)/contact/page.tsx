import type { Metadata } from 'next';
import { ContactView } from '@/components/views/ContactView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('en', 'contact');

export default function ContactPage() {
  return <ContactView locale="en" />;
}
