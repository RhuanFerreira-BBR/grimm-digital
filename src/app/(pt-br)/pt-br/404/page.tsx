import type { Metadata } from 'next';
import { NotFoundView } from '@/components/views/NotFoundView';

export const metadata: Metadata = {
  title: '404 — Página Não Encontrada — Grimm',
  description: 'A página solicitada não consta nesta edição de grimmdev.com.',
  robots: { index: false, follow: true },
};

export default function PtBrNotFoundPage() {
  return <NotFoundView locale="pt-br" />;
}
