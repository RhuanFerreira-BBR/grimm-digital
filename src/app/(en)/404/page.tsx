import type { Metadata } from 'next';
import { NotFoundView } from '@/components/views/NotFoundView';

export const metadata: Metadata = {
  title: '404 — Page Not Found — Grimm',
  description: 'The requested page does not exist in this edition of grimmdev.com.',
  robots: { index: false, follow: true },
};

export default function EnNotFoundPage() {
  return <NotFoundView locale="en" />;
}
