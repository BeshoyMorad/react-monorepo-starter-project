'use client';

// The workspace UI is client code (it uses state, effects and Radix). Server components such as
// the pages import it from here: this one `'use client'` boundary makes every export below usable
// in a server component, so `@workspace/ui` itself stays free of Next.js directives.
export { Button } from '@workspace/ui/ui/button';
export { CopyText } from '@workspace/ui/CopyText';
export { PageWrapper } from '@workspace/ui/PageWrapper';
export { StatusBadge } from '@workspace/ui/StatusBadge';
export { Tabs } from '@workspace/ui/Tabs';
