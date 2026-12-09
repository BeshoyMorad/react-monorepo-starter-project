import type { ReactNode } from 'react';

/** Rich-text tags for messages: `<code>x</code>` renders as inline code. Pass it to `t.rich`. */
export const richText = {
  code: (chunks: ReactNode) => (
    <code className="bg-bg-default rounded px-1 font-mono text-[0.85em]">{chunks}</code>
  ),
};
