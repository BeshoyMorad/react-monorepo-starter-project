import { Skeleton } from '@workspace/ui/ui/skeleton';

export function FileUploadSkeleton() {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-4 w-24 rounded" />
      <Skeleton className="h-32 w-full rounded-xl" />
    </div>
  );
}
