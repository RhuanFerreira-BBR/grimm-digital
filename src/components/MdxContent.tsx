import { compile, run } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';
import { slugifyHeading } from '@/lib/blog';

interface MdxContentProps {
  source: string;
}

interface HastNode {
  type?: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

function getNodeText(node: HastNode): string {
  if (node.type === 'text' && typeof node.value === 'string') {
    return node.value;
  }
  if (!Array.isArray(node.children)) return '';
  return node.children.map(getNodeText).join('');
}

/**
 * Generates ASCII heading IDs with the exact same `slugifyHeading` function
 * used by `extractHeadings()` in `src/lib/blog.ts`, guaranteeing 1:1 parity
 * between Table of Contents links and rendered `<h2>`/`<h3>` elements (including
 * Portuguese diacritics such as ç, ã, and â).
 */
function rehypeAsciiSlug() {
  return (tree: HastNode) => {
    const counts = new Map<string, number>();

    const visit = (node: HastNode) => {
      if (
        node.type === 'element' &&
        (node.tagName === 'h2' || node.tagName === 'h3') &&
        !node.properties?.id
      ) {
        const text = getNodeText(node).trim();
        const baseId = slugifyHeading(text);
        if (baseId) {
          const seen = counts.get(baseId) ?? 0;
          counts.set(baseId, seen + 1);
          const id = seen === 0 ? baseId : `${baseId}-${seen}`;
          node.properties = { ...node.properties, id };
        }
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          visit(child);
        }
      }
    };

    visit(tree);
  };
}

export async function MdxContent({ source }: MdxContentProps) {
  const compiled = await compile(source, {
    outputFormat: 'function-body',
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeAsciiSlug,
      [
        rehypePrettyCode,
        {
          theme: 'vesper',
          keepBackground: false,
        },
      ],
    ],
  });

  const { default: MDXComponent } = await run(compiled, {
    ...runtime,
    baseUrl: import.meta.url,
  });

  return (
    <div className="grimm-prose">
      <MDXComponent />
    </div>
  );
}
