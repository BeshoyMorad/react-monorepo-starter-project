import type { ComponentProps } from 'react';
import { cn } from '@workspace/core/utils';

export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      className={cn('bg-bg-loading animate-pulse rounded-md', className)}
      {...props}
    />
  );
}
