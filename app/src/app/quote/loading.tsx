import { Skeleton } from "@/components/ui/skeleton";
import { ShieldCheck, Clock, Truck } from "lucide-react";

const TRUST_BADGES = [
  { icon: ShieldCheck, text: "UN-Certified Packaging" },
  { icon: Clock, text: "Response in < 2 Hours" },
  { icon: Truck, text: "Pan-India Dispatch" },
];

export default function QuoteLoading() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container-page relative py-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow">Agrochemical Bulk Quotation</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Request a
              <span className="text-primary"> technical quote</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Share your formula type (EC, SL, SC), required size, and volume. Our technical sales engineers will respond immediately with pricing, lead times, and compatibility data.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              {TRUST_BADGES.map((b) => (
                <div key={b.text} className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <b.icon className="h-4 w-4 text-primary" />
                  {b.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_380px]">
          {/* Main Form Skeleton */}
          <div className="relative overflow-hidden rounded-[2rem] border border-border/50 bg-surface/90 p-6 sm:p-10 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)]">
            <h2 className="font-display text-lg font-bold mb-6 text-foreground/90 border-b border-border pb-3">Product Requirements</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i}>
                  <Skeleton className="h-3 w-16 mb-2" />
                  <Skeleton className="h-14 w-full rounded-xl" />
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <h2 className="font-display text-lg font-bold mb-6 text-foreground/90 border-b border-border pb-3">Your Details</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i}>
                    <Skeleton className="h-3 w-20 mb-2" />
                    <Skeleton className="h-14 w-full rounded-xl" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <Skeleton className="h-3 w-32 mb-2" />
              <Skeleton className="h-[88px] w-full rounded-xl" />
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 border-t border-border pt-6">
              <Skeleton className="h-12 w-full sm:w-48 rounded-xl" />
              <Skeleton className="h-3 w-64" />
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="space-y-6 lg:sticky lg:top-24 self-start">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <Skeleton className="h-3 w-32 mb-4" />
              <div className="space-y-3">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-40" />
              </div>
              <Skeleton className="h-10 w-full mt-4 rounded-lg" />
            </div>

            <div className="rounded-2xl border border-border bg-primary-soft/30 p-6">
              <Skeleton className="h-4 w-32 mb-4" />
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
