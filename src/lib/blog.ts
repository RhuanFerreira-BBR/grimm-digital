import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';
import type { Locale } from './i18n';

const BLOG_ROOT = path.join(process.cwd(), 'content', 'blog');

const frontmatterSchema = z.object({
  title: z.string().min(3),
  metaTitle: z.string().min(3).optional(),
  description: z.string().min(10),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must follow YYYY-MM-DD'),
  locale: z.enum(['en', 'pt-br']),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  coverCaption: z.string().optional(),
  translationSlug: z.string().optional(),
  relatedService: z.enum(['web', 'headless', 'aem', 'performance']).optional(),
  relatedWork: z.enum(['aem-platform', 'headless-commerce', 'static-font-cdn']).optional(),
});

export type BlogFrontmatter = z.infer<typeof frontmatterSchema>;

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPostSummary extends BlogFrontmatter {
  slug: string;
  readingTimeMinutes: number;
}

export interface BlogPost extends BlogPostSummary {
  content: string;
  headings: TocHeading[];
}

export function slugifyHeading(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split(/\r?\n/);
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();
  let inCodeFence = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;
    const hashes = match[1];
    const rawText = match[2];
    if (!hashes || !rawText) continue;

    const cleanText = rawText.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*_]/g, '');
    const baseId = slugifyHeading(cleanText);
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen}`;

    headings.push({
      id,
      text: cleanText,
      level: hashes.length === 2 ? 2 : 3,
    });
  }

  return headings;
}

function calculateReadingTime(markdown: string): number {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()-]/g, ' ')
    .trim();
  const words = plain ? plain.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / 200));
}

function readPostFile(locale: Locale, fileName: string): BlogPost {
  const fullPath = path.join(BLOG_ROOT, locale, fileName);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(raw);
  const parsed = frontmatterSchema.parse(data);

  if (parsed.locale !== locale) {
    throw new Error(
      `Blog post "${fileName}" in "${locale}/" declares mismatched locale "${parsed.locale}".`,
    );
  }

  const slug = fileName.replace(/\.mdx$/, '');
  return {
    ...parsed,
    slug,
    readingTimeMinutes: calculateReadingTime(content),
    content,
    headings: extractHeadings(content),
  };
}

export function getAllPosts(locale: Locale): BlogPostSummary[] {
  const dir = path.join(BLOG_ROOT, locale);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((file) => file.endsWith('.mdx'));
  return files
    .map((file) => {
      const post = readPostFile(locale, file);
      return {
        slug: post.slug,
        title: post.title,
        metaTitle: post.metaTitle,
        description: post.description,
        date: post.date,
        locale: post.locale,
        tags: post.tags,
        cover: post.cover,
        coverAlt: post.coverAlt,
        coverCaption: post.coverCaption,
        translationSlug: post.translationSlug,
        relatedService: post.relatedService,
        relatedWork: post.relatedWork,
        readingTimeMinutes: post.readingTimeMinutes,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPostSlugs(locale: Locale): string[] {
  return getAllPosts(locale).map((post) => post.slug);
}

export function getPostBySlug(locale: Locale, slug: string): BlogPost | null {
  const fileName = `${slug}.mdx`;
  const fullPath = path.join(BLOG_ROOT, locale, fileName);
  if (!fs.existsSync(fullPath)) return null;
  return readPostFile(locale, fileName);
}

export function getAdjacentPosts(
  locale: Locale,
  slug: string,
): { prev: BlogPostSummary | null; next: BlogPostSummary | null } {
  const posts = getAllPosts(locale);
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  };
}
