import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProductLoading() {
  return (
    <>
      <div className="border-b border-border bg-surface sticky top-16 z-30 shadow-sm sm:static sm:shadow-none transition-all">
        <div className="container-page py-3 sm:py-4">
          <Link href="/products" className="inline-flex items-center text-xs font-semibold text-muted-foreground hover:text-primary transition-colors group pointer-events-none">
            <ArrowLeft className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-4 sm:w-4 transition-transform group-hover:-translate-x-1" />
            Back to Catalogue
          </Link>
        </div>
      </div>

      <div className="container-page py-6 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Left: Image Skeleton */}
          <div className="flex flex-col gap-4">
            <Skeleton className="aspect-square w-full rounded-2xl border border-border" />
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-xl border border-border" />
              ))}
            </div>
          </div>

          {/* Right: Details Skeleton */}
          <div className="flex flex-col">
            <div className="mb-6 space-y-4 mt-2">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-3 w-full">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-5 w-20 rounded-full" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                  <Skeleton className="h-8 sm:h-12 w-3/4" />
                </div>
              </div>
              <Skeleton className="h-4 w-full mt-4" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-1/2" />
            </div>

            <div className="mb-8 space-y-4">
              <Skeleton className="h-[120px] w-full rounded-xl" />
            </div>
            
            <div className="mb-8 space-y-4">
              <Skeleton className="h-[200px] w-full rounded-xl" />
            </div>
            
            <div className="mt-auto space-y-3 pt-6 border-t border-border">
              <Skeleton className="h-12 sm:h-14 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
