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
  return getPostSlugs('pt-br').map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug('pt-br', slug);
  if (!post) return {};

  const ptPath = getBlogPostRoute('pt-br', post.slug);
  const enPath = post.translationSlug ? getBlogPostRoute('en', post.translationSlug) : undefined;

  return buildPageMetadata({
    locale: 'pt-br',
    title: post.metaTitle ?? `${post.title} — Grimm`,
    description: post.description,
    pathname: ptPath,
    enPathname: enPath,
    ptPathname: ptPath,
    type: 'article',
    publishedTime: post.date,
    tags: post.tags,
    ogImage: post.cover,
    ogImageAlt: post.coverAlt ?? post.title,
  });
}

export default async function PtBrBlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug('pt-br', slug);
  if (!post) notFound();

  const adjacent = getAdjacentPosts('pt-br', slug);
  return <BlogPostView locale="pt-br" post={post} adjacent={adjacent} />;
}
