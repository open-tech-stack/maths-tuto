// components/dashboard/MathContent.tsx
'use client';

import { useEffect, useRef } from 'react';
import renderMathInElement from 'katex/contrib/auto-render';

export default function MathContent({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      renderMathInElement(containerRef.current, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false },
        ],
        throwOnError: false,
      });
    }
  }, [html]);

  return (
    <div
      ref={containerRef}
      className="font-book prose prose-lg prose-slate dark:prose-invert max-w-none leading-relaxed [&_.katex]:text-[1.05em]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}