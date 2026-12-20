"use client";

import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, Filter, X } from "lucide-react";
import { Suspense, useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product-card";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Product } from "@/lib/sample-products";
import { cn } from "@/lib/utils";

const SIZE_OPTIONS = ["50 ML", "100 ML", "250 ML", "500 ML", "1000 ML"];
const CATEGORY_OPTIONS = ["Round", "Square", "Narrow Neck", "Wide Mouth", "Handle"] as const;

function ProductsList({ products }: { products: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const size = searchParams.get("size");
  const q = searchParams.get("q");
  const category = searchParams.get("category");
  const colour = searchParams.get("colour");
  const material = searchParams.get("material");

  const filteredProducts = products.filter((p) => {
    if (size && !p.sizes.some((s) => s.label === size)) return false;
    if (category && p.category !== category) return false;
    if (colour && !p.colours.some((c) => c.name === colour)) return false;
    if (material && p.material !== material) return false;
    if (q) {
      const needle = q.toLowerCase();
      const haystack = [
        p.name,
        p.shape,
        p.material,
        ...p.applications,
        ...p.sizes.map((s) => s.label),
        ...p.colours.map((c) => c.name),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  });

  const ALL_COLOURS = Array.from(new Set(products.flatMap((p) => p.colours.map((c) => c.name)))).sort();
  const ALL_MATERIALS = Array.from(new Set(products.map((p) => p.material))).sort();

  const [open, setOpen] = useState(false);
  const [localSize, setLocalSize] = useState<string | null>(size);
  const [localCategory, setLocalCategory] = useState<string | null>(category);
  const [localColour, setLocalColour] = useState<string | null>(colour);
  const [localMaterial, setLocalMaterial] = useState<string | null>(material);
  const [searchInput, setSearchInput] = useState(q ?? "");

  // Keep typing local and update the URL once the user pauses, rather than
  // triggering a server navigation for every keystroke.
  useEffect(() => {
    setSearchInput(q ?? "");
  }, [q]);

  useEffect(() => {
    if (searchInput === (q ?? "")) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (searchInput.trim()) params.set("q", searchInput);
      else params.delete("q");
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    }, 250);

    return () => clearTimeout(timer);
  }, [searchInput, q, pathname, router, searchParams]);

  useEffect(() => {
    if (open) {
      setLocalSize(size);
      setLocalCategory(category);
      setLocalColour(colour);
      setLocalMaterial(material);
    }
  }, [open, size, category, colour, material]);

  const activeFiltersCount = [size, category, colour, material].filter(Boolean).length;
  
  const matchingCount = products.filter((p) => {
    if (localSize && !p.sizes.some((s) => s.label === localSize)) return false;
    if (localCategory && p.category !== localCategory) return false;
    if (localColour && !p.colours.some((c) => c.name === localColour)) return false;
    if (localMaterial && p.material !== localMaterial) return false;
    if (q) {
      const needle = q.toLowerCase();
      const haystack = [p.name, p.shape, p.material, ...p.applications, ...p.sizes.map((s) => s.label), ...p.colours.map((c) => c.name)].join(" ").toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  }).length;

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (localSize) params.set("size", localSize); else params.delete("size");
    if (localCategory) params.set("category", localCategory); else params.delete("category");
    if (localColour) params.set("colour", localColour); else params.delete("colour");
    if (localMaterial) params.set("material", localMaterial); else params.delete("material");
    router.push(pathname + "?" + params.toString());
    setOpen(false);
  };

  const clearLocalFilters = () => {
    setLocalSize(null);
    setLocalCategory(null);
    setLocalColour(null);
    setLocalMaterial(null);
  };

  const clearUrlFilters = () => {
    router.push(pathname);
  };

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

      {/* ZEPTO/SWIGGY STYLE STICKY SEARCH & QUICK FILTERS */}
      <section className="bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 sticky top-16 z-30 shadow-sm transition-all pb-3">
        <div className="container-page pt-4 flex flex-col gap-3">
          
          {/* Top Row: Search & Advanced Filter */}
          <div className="flex items-center gap-3 w-full">
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-zinc-400 group-focus-within:text-primary transition-colors" />
              </div>
              <Input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search products, sizes, shapes..."
                className="h-12 w-full bg-zinc-100 dark:bg-zinc-900 border-transparent hover:border-zinc-300 dark:hover:border-zinc-700 focus:border-primary focus:bg-white dark:focus:bg-zinc-950 pl-12 pr-10 rounded-2xl text-[15px] shadow-inner transition-all placeholder:text-zinc-500"
              />
              {q && (
                <button
                  onClick={() => setSearchInput("")}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-12 w-12 sm:w-auto shrink-0 px-0 sm:px-5 rounded-2xl border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 flex items-center justify-center gap-2 relative transition-all active:scale-95">
                  <Filter className="h-5 w-5 text-zinc-700 dark:text-zinc-300" />
                  <span className="hidden sm:inline font-semibold text-[15px]">Filter</span>
                  {activeFiltersCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground border-2 border-white dark:border-zinc-950 shadow-sm">
                      {activeFiltersCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="w-[85vw] sm:max-w-md flex flex-col p-0 rounded-l-[2rem] sm:rounded-l-none border-l border-zinc-200 dark:border-zinc-800">
                <SheetHeader className="px-6 py-5 border-b border-zinc-200 dark:border-zinc-800 text-left bg-zinc-50/50 dark:bg-zinc-900/50">
                  <SheetTitle className="flex justify-between items-center pr-10 text-xl font-bold">
                    Filters
                    {activeFiltersCount > 0 && (
                      <Button variant="ghost" size="sm" onClick={clearLocalFilters} className="h-8 text-xs font-semibold text-primary hover:text-primary/80 hover:bg-primary/10 rounded-full px-3">
                        Reset all
                      </Button>
                    )}
                  </SheetTitle>
                </SheetHeader>
                <ScrollArea className="flex-1 px-6 py-6">
                  <div className="space-y-8">
                    {/* Category Filter */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Category / Shape</h3>
                      <div className="flex flex-wrap gap-2">
                        {CATEGORY_OPTIONS.map((c) => (
                          <button
                            key={c}
                            onClick={() => setLocalCategory(localCategory === c ? null : c)}
                            className={cn(
                              "rounded-full border px-4 py-2 text-sm font-semibold transition-all active:scale-95",
                              localCategory === c ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700",
                            )}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Size Filter */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Size</h3>
                      <div className="flex flex-wrap gap-2">
                        {SIZE_OPTIONS.map((s) => (
                          <button
                            key={s}
                            onClick={() => setLocalSize(localSize === s ? null : s)}
                            className={cn(
                              "rounded-full border px-4 py-2 text-sm font-semibold transition-all active:scale-95",
                              localSize === s ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700",
                            )}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Colour Filter */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Colour</h3>
                      <div className="flex flex-wrap gap-2">
                        {ALL_COLOURS.map((c) => (
                          <button
                            key={c}
                            onClick={() => setLocalColour(localColour === c ? null : c)}
                            className={cn(
                              "rounded-full border px-4 py-2 text-sm font-semibold transition-all active:scale-95",
                              localColour === c ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700",
                            )}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Material Filter */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Material</h3>
                      <div className="flex flex-wrap gap-2">
                        {ALL_MATERIALS.map((m) => (
                          <button
                            key={m}
                            onClick={() => setLocalMaterial(localMaterial === m ? null : m)}
                            className={cn(
                              "rounded-full border px-4 py-2 text-sm font-semibold transition-all active:scale-95",
                              localMaterial === m ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700",
                            )}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollArea>
                <div className="p-4 sm:p-6 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                  <Button onClick={applyFilters} className="w-full h-12 rounded-xl text-[15px] font-bold shadow-lg shadow-primary/20">
                    Show {matchingCount} products
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Bottom Row: Horizontal Quick Category Filters */}
          <div className="flex w-full overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 gap-2 sm:gap-2.5 [&::-webkit-scrollbar]:hidden items-center">
            <button
              onClick={() => {
                const params = new URLSearchParams(searchParams.toString());
                params.delete("category");
                router.push(pathname + "?" + params.toString());
              }}
              className={cn(
                "shrink-0 rounded-xl px-5 py-2 text-[14px] font-bold transition-all border whitespace-nowrap active:scale-95",
                !category
                  ? "bg-zinc-900 border-zinc-900 text-white dark:bg-white dark:border-white dark:text-zinc-900 shadow-md"
                  : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"
              )}
            >
              All
            </button>
            {CATEGORY_OPTIONS.map((c) => {
              const isActive = category === c;
              return (
                <button
                  key={c}
                  onClick={() => {
                    const params = new URLSearchParams(searchParams.toString());
                    if (isActive) params.delete("category");
                    else params.set("category", c);
                    router.push(pathname + "?" + params.toString());
                  }}
                  className={cn(
                    "shrink-0 rounded-xl px-5 py-2 text-[14px] font-bold transition-all border whitespace-nowrap active:scale-95",
                    isActive
                      ? "bg-zinc-900 border-zinc-900 text-white dark:bg-white dark:border-white dark:text-zinc-900 shadow-md"
                      : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-background py-10 lg:py-14 min-h-[50vh]">
        <div className="container-page">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> product{filteredProducts.length === 1 ? "" : "s"}
            </p>
            {(size || q || category || colour || material) && (
              <button
                onClick={clearUrlFilters}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-surface p-12 text-center">
              <p className="font-display text-xl font-bold">No matching bottles</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try different filters or clear them.
              </p>
              <Button onClick={clearUrlFilters} variant="outline" className="mt-6">
                Clear filters
              </Button>
            </div>
          ) : null}
        </div>
        
        {filteredProducts.length > 0 && (
          <div className="w-full border-t border-border bg-surface mt-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-border w-full max-w-[960px] mx-auto">
              {filteredProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export function ProductsClient({ products }: { products: Product[] }) {
  return (
    <Suspense fallback={<div className="p-20 text-center text-muted-foreground">Loading products...</div>}>
      <ProductsList products={products} />
    </Suspense>
  );
}

