import type { Metadata } from 'next';
import { BlogIndexView } from '@/components/views/BlogIndexView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('pt-br', 'blog');

export default function PtBrBlogPage() {
  return <BlogIndexView locale="pt-br" />;
}
