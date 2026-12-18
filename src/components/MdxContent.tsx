import { compile, run } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

interface MdxContentProps {
  source: string;
}

export async function MdxContent({ source }: MdxContentProps) {
  const compiled = await compile(source, {
    outputFormat: 'function-body',
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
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
