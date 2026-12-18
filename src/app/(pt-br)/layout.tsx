import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../globals.css';
import { SiteLayout } from '@/components/SiteLayout';
import { SHARED_LAYOUT_METADATA, SHARED_VIEWPORT } from '@/lib/seo';

export const metadata: Metadata = SHARED_LAYOUT_METADATA;
export const viewport: Viewport = SHARED_VIEWPORT;

export default function PortugueseRootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="pt-br">{children}</SiteLayout>;
}
