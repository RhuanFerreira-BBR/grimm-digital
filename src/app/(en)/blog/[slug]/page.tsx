import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogPostView } from '@/components/views/BlogPostView';
import { getAdjacentPosts, getPostBySlug, getPostSlugs } from '@/lib/blog';
import { getBlogPostRoute } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs('en').map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug('en', slug);
  if (!post) return {};

  const enPath = getBlogPostRoute('en', post.slug);
  const ptPath = post.translationSlug ? getBlogPostRoute('pt-br', post.translationSlug) : undefined;

  return buildPageMetadata({
    locale: 'en',
    title: post.metaTitle ?? `${post.title} — Grimm`,
    description: post.description,
    pathname: enPath,
    enPathname: enPath,
    ptPathname: ptPath,
    type: 'article',
    publishedTime: post.date,
    tags: post.tags,
    ogImage: post.cover,
    ogImageAlt: post.coverAlt ?? post.title,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug('en', slug);
  if (!post) notFound();

  const adjacent = getAdjacentPosts('en', slug);
  return <BlogPostView locale="en" post={post} adjacent={adjacent} />;
}
