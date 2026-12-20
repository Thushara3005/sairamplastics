import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function ProductCardSkeleton({ className }: { className?: string }) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden border-r border-b border-border bg-surface",
        className,
      )}
    >
      {/* Image Skeleton */}
      <div className="aspect-square bg-surface-muted relative">
        <Skeleton className="h-full w-full rounded-none" />
      </div>
      
      <div className="flex flex-1 flex-col gap-2 sm:gap-3 p-3 sm:p-4">
        {/* Category & Material Skeleton */}
        <div className="flex items-start justify-between gap-1 sm:gap-2">
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-2 w-12 sm:w-16" />
            <Skeleton className="h-4 w-3/4 sm:h-5" />
          </div>
          <Skeleton className="h-4 sm:h-5 w-10 sm:w-12 rounded-full" />
        </div>

        {/* Description Skeleton */}
        <div className="hidden sm:block space-y-1 mt-1">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>

        {/* Stats Skeleton */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-2">
          <div className="space-y-1.5">
            <Skeleton className="h-2 w-8" />
            <Skeleton className="h-3 w-16" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-2 w-8" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>

        {/* Colours Skeleton */}
        <div className="flex items-center gap-1.5 sm:gap-2 mt-auto pt-1 sm:pt-0">
          <Skeleton className="h-2 w-10 hidden sm:block" />
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Skeleton className="h-3 w-3 sm:h-4 sm:w-4 rounded-full" />
            <Skeleton className="h-3 w-3 sm:h-4 sm:w-4 rounded-full" />
            <Skeleton className="h-3 w-3 sm:h-4 sm:w-4 rounded-full" />
          </div>
        </div>

        {/* Buttons Skeleton */}
        <div className="mt-2 sm:mt-auto grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-1.5 sm:gap-2 pt-1 sm:pt-2 border-t border-border sm:border-t-0">
          <Skeleton className="h-8 sm:h-10 w-full rounded-md" />
          <Skeleton className="h-8 sm:h-10 w-full sm:w-10 rounded-md" />
        </div>
      </div>
    </article>
  );
}
