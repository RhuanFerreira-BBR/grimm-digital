import type { Metadata } from 'next';
import { BlogIndexView } from '@/components/views/BlogIndexView';
import { buildStaticRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = buildStaticRouteMetadata('en', 'blog');

export default function BlogPage() {
  return <BlogIndexView locale="en" />;
}
