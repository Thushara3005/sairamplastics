import { ProductCardSkeleton } from "@/components/product-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ProductsLoading() {
  return (
    <>
      <section className="hidden md:block border-b border-border bg-surface">
        <div className="container-page py-10 lg:py-14">
          <p className="eyebrow">Catalogue</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            HDPE bottle range
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Every bottle design is available in multiple sizes and colours. Pick a design to
            configure your exact variant and request a quotation.
          </p>
        </div>
      </section>

      {/* ZEPTO/SWIGGY STYLE STICKY SEARCH & QUICK FILTERS SKELETON */}
      <section className="bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 sticky top-16 z-30 shadow-sm transition-all pb-3">
        <div className="container-page pt-4 flex flex-col gap-3">
          <div className="flex items-center gap-3 w-full">
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-zinc-400" />
              </div>
              <Input
                disabled
                placeholder="Search products, sizes, shapes..."
                className="h-12 w-full bg-zinc-100 dark:bg-zinc-900 border-transparent pl-12 pr-10 rounded-2xl text-[15px] shadow-inner transition-all placeholder:text-zinc-500 opacity-70"
              />
            </div>
            <Button disabled variant="outline" className="h-12 w-12 sm:w-auto shrink-0 px-0 sm:px-5 rounded-2xl border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm flex items-center justify-center gap-2 opacity-70">
              <Filter className="h-5 w-5 text-zinc-700 dark:text-zinc-300" />
              <span className="hidden sm:inline font-semibold text-[15px]">Filter</span>
            </Button>
          </div>
          <div className="flex w-full overflow-x-hidden pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 gap-2 sm:gap-2.5 items-center">
             <Skeleton className="h-[38px] w-16 rounded-xl" />
             <Skeleton className="h-[38px] w-20 rounded-xl" />
             <Skeleton className="h-[38px] w-24 rounded-xl" />
             <Skeleton className="h-[38px] w-28 rounded-xl" />
          </div>
        </div>
      </section>

      <section className="bg-background py-10 lg:py-14 min-h-[50vh]">
        <div className="container-page">
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
        
        <div className="w-full border-t border-border bg-surface mt-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-border w-full max-w-[960px] mx-auto">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
