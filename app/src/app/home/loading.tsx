import { Skeleton } from "@/components/ui/skeleton";
import { ProductCardSkeleton } from "@/components/product-card-skeleton";

export default function HomeLoading() {
  return (
    <>
      {/* HERO SKELETON */}
      <section className="relative overflow-hidden bg-gradient-to-b from-surface to-surface-muted">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container-page flex flex-col lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center gap-y-10 lg:gap-x-16 pt-6 pb-14 lg:pt-8 lg:pb-12">
          
          {/* Left Column */}
          <div className="flex flex-col items-start w-full gap-6 z-20">
            <div className="flex flex-col items-start w-full">
              <Skeleton className="h-20 sm:h-24 w-48 mb-4 rounded-xl" />
              <Skeleton className="h-6 w-80 rounded-full" />
              <div className="mt-4 space-y-3 w-full">
                <Skeleton className="h-10 sm:h-14 w-full" />
                <Skeleton className="h-10 sm:h-14 w-3/4" />
              </div>
            </div>

            <div className="space-y-2 w-full max-w-xl">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-4/5" />
            </div>

            <div className="flex flex-row w-full gap-3 sm:w-auto">
              <Skeleton className="h-12 w-32 rounded-xl" />
              <Skeleton className="h-12 w-32 rounded-xl" />
            </div>

            <div className="grid w-full max-w-lg grid-cols-2 gap-x-4 gap-y-4 border-t border-border pt-5 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i}>
                  <Skeleton className="h-3 w-16 mb-1" />
                  <Skeleton className="h-6 w-24" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (Hero Carousel Skeleton) */}
          <div className="order-2 lg:col-start-2 relative w-[calc(100%+2rem)] sm:w-full -mx-4 sm:mx-0 z-10 lg:z-auto my-2 lg:-mt-10 xl:-mt-16 hidden lg:block">
            <Skeleton className="aspect-square w-full rounded-[3rem] bg-surface-muted/50 border border-border" />
          </div>
        </div>
      </section>

      {/* QUICK SIZE FINDER SKELETON */}
      <section className="border-y border-border bg-surface-muted">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
          <div className="shrink-0 space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-6 w-64" />
          </div>
          <div className="flex w-full gap-3 sm:w-auto overflow-hidden">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-24 rounded-full" />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SKELETON */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container-page">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div className="space-y-3">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-8 sm:h-10 w-80" />
              <Skeleton className="h-4 w-64" />
            </div>
          </div>
        </div>
        <div className="w-full border-t border-border bg-surface mt-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-border w-full max-w-[960px] mx-auto">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
