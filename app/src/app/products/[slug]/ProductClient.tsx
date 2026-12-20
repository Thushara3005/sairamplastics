"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone, Box, Layers, Package, Briefcase } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SITE, tel, whatsappForProduct } from "@/lib/site";
import { cn } from "@/lib/utils";
import { CldImage } from "next-cloudinary";
import { ExpandableText } from "@/components/expandable-text";

import type { Product } from "@/lib/sample-products";

export function ProductClient({ product, related }: { product: any, related: any[] }) {
  const [size, setSize] = useState(product.sizes[Math.floor(product.sizes.length / 2)]?.label ?? product.sizes[0]?.label);
  const [colour, setColour] = useState(product.colours[0]?.name);
  const [qty, setQty] = useState<number | "">(product.moq);
  const [activeImage, setActiveImage] = useState<string>(product.image);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    const sId = product.sizes.find((s: any) => s.label === size)?.id;
    const cId = product.colours.find((c: any) => c.name === colour)?.id;
    if (sId && cId && product.variants && product.imagesData) {
      const variant = product.variants.find((v: any) => v.sizeId === sId && v.colourId === cId);
      if (variant) {
        const matchingImage = product.imagesData.find((img: any) => img.variantIds?.includes(variant.id));
        if (matchingImage) {
          setActiveImage(matchingImage.storagePath || matchingImage.url);
          return;
        }
      }
    }
    setActiveImage(product.image);
  }, [size, colour, product]);

  const selectedColour = product.colours.find((c: any) => c.name === colour)!;

  const waLink = useMemo(
    () =>
      whatsappForProduct({
        productName: product.name,
        size,
        colour,
        quantity: qty || undefined,
      }),
    [product.name, size, colour, qty],
  );

  return (
    <>
      <div className="border-b border-border bg-surface">
        <div className="container-page py-4 text-xs text-muted-foreground">
          <Link href="/products" className="hover:text-primary">Products</Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      <section className="bg-background py-8 lg:py-14">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          {/* Gallery */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-[24px] border border-border/60 bg-gradient-to-b from-surface to-surface-muted flex items-center justify-center h-[50vh] max-h-[500px] shadow-sm">
              {(() => {
                const imgStr = activeImage;
                const isFailed = failedImages.has(imgStr);
                const src = isFailed ? "/logo.png" : (imgStr || "/logo.png");
                const isCloudinary = src && !src.startsWith('/') && !src.startsWith('http') && !src.startsWith('data:') && !src.startsWith('local_');
                
                if (isCloudinary && !isFailed) {
                  return <CldImage src={src} alt={`${product.name} in ${colour}, ${size}`} width={900} height={1100} className="h-full w-full object-contain p-4 transition-opacity duration-300" onError={() => setFailedImages(prev => new Set(prev).add(imgStr))} />;
                }
                return <img src={src} alt={`${product.name} in ${colour}, ${size}`} loading="lazy" className="h-full w-full object-contain p-4 transition-opacity duration-300" onError={(e) => { if (!e.currentTarget.src.endsWith('/logo.png')) setFailedImages(prev => new Set(prev).add(imgStr)); }} />;
              })()}
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.gallery.slice(0, 4).map((src: any, i: number) => {
                const srcStr = typeof src === 'string' ? src : (src as any).src;
                return (
                  <div
                    key={i}
                    onClick={() => setActiveImage(srcStr)}
                    className={cn(
                      "aspect-square flex items-center justify-center overflow-hidden rounded-xl border bg-surface hover:border-primary/50 transition-colors cursor-pointer shadow-sm hover:shadow-md",
                      activeImage === srcStr ? "border-primary/60 ring-2 ring-primary/60" : "border-border/60"
                    )}
                  >
                    {(() => {
                      const isFailed = failedImages.has(srcStr);
                      const src = isFailed ? "/logo.png" : (srcStr || "/logo.png");
                      const isCloudinary = src && !src.startsWith('/') && !src.startsWith('http') && !src.startsWith('data:') && !src.startsWith('local_');
                      
                      if (isCloudinary && !isFailed) {
                        return <CldImage src={src} width={400} height={400} alt="" className="h-full w-full object-contain p-1" onError={() => setFailedImages(prev => new Set(prev).add(srcStr))} />;
                      }
                      return <img src={src} alt="" loading="lazy" className="h-full w-full object-contain p-1" onError={(e) => { if (!e.currentTarget.src.endsWith('/logo.png')) setFailedImages(prev => new Set(prev).add(srcStr)); }} />;
                    })()}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Configuration rail */}
          <div>
            <p className="eyebrow">{product.category}</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {product.name}
            </h1>
            <ExpandableText text={product.shortDescription} maxLines={2} className="mt-3" textClassName="text-muted-foreground leading-relaxed" />

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4 rounded-xl border border-border/40 bg-surface/50 p-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-background border border-border/60 shadow-sm">
                  <Layers className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-mono">Material</p>
                  <p className="text-sm font-semibold text-foreground leading-tight">{product.material}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-background border border-border/60 shadow-sm">
                  <Package className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-mono">MOQ</p>
                  <p className="text-sm font-semibold text-foreground leading-tight">{product.moq.toLocaleString()} Nos</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-background border border-border/60 shadow-sm">
                  <Box className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-mono">Shape</p>
                  <p className="text-sm font-semibold text-foreground leading-tight">{product.shape}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-background border border-border/60 shadow-sm">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-mono">Applications</p>
                  <p className="text-sm font-semibold text-foreground leading-tight">{product.applications.slice(0, 2).join(", ")}</p>
                </div>
              </div>
            </div>

            {/* Size */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Choose bottle size
                </p>
                <span className="text-xs text-muted-foreground">{product.sizes.length} sizes</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s: any) => (
                  <button
                    key={s.label}
                    onClick={() => setSize(s.label)}
                    className={cn(
                      "min-w-[74px] rounded-lg border px-4 py-2 text-sm font-semibold transition-all duration-200",
                      size === s.label
                        ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-[1.02]"
                        : "border-border/60 bg-surface text-foreground hover:border-primary/60 hover:bg-surface-muted shadow-sm",
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Colour */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Choose colour
                </p>
                <span className="text-xs text-muted-foreground">
                  Selected: <span className="font-semibold text-foreground">{selectedColour.name}</span>
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colours.map((c: any) => (
                  <button
                    key={c.name}
                    onClick={() => setColour(c.name)}
                    title={c.name}
                    aria-label={c.name}
                    className={cn(
                      "relative grid h-10 w-10 place-items-center rounded-full border-2 transition-transform shadow-sm",
                      colour === c.name
                        ? "border-primary scale-110"
                        : "border-border hover:border-primary/60",
                    )}
                    style={{ backgroundColor: c.hex }}
                  >
                    {colour === c.name && (
                      <Check
                        className={cn(
                          "h-4 w-4",
                          c.hex === "#FFFFFF" || c.hex === "#EAEAEA" ? "text-foreground" : "text-white",
                        )}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Size Specs Table */}
            {(() => {
              const s = product.sizes.find((x: any) => x.label === size);
              if (!s) return null;
              
              const packingKeys = s.cartonPacking ? Object.keys(s.cartonPacking) : [];
              
              return (
                <div className="mt-6 space-y-4">
                  {/* General Specifications Table */}
                  <div className="rounded-xl border border-border/60 bg-surface shadow-sm overflow-hidden">
                    <div className="bg-surface-muted/50 px-4 py-2.5 border-b border-border/60">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground font-mono">
                        {s.label} Specifications
                      </p>
                    </div>
                    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-sm">
                      {/* Dimensions */}
                      <div>
                        <p className="text-xs text-muted-foreground mb-1.5 font-semibold">Dimensions</p>
                        <ul className="space-y-1.5">
                          <li className="flex justify-between border-b border-border/50 pb-1.5">
                            <span className="text-muted-foreground">Height</span>
                            <span className="font-medium text-foreground">{s.height || "—"} mm</span>
                          </li>
                          <li className="flex justify-between border-b border-border/50 pb-1.5">
                            <span className="text-muted-foreground">Diameter / Width</span>
                            <span className="font-medium text-foreground">{s.width || "—"} mm</span>
                          </li>
                          <li className="flex justify-between border-b border-border/50 pb-1.5">
                            <span className="text-muted-foreground">Neck Size</span>
                            <span className="font-medium text-foreground">{s.neckSize || "—"} mm</span>
                          </li>
                          <li className="flex justify-between pb-1.5">
                            <span className="text-muted-foreground">Empty Weight</span>
                            <span className="font-medium text-foreground">{s.weight || "—"} g</span>
                          </li>
                        </ul>
                      </div>

                      {/* Label Fitting */}
                      <div>
                        <p className="text-xs text-muted-foreground mb-1.5 font-semibold">Label Fitting</p>
                        <ul className="space-y-1.5">
                          <li className="flex justify-between border-b border-border/50 pb-1.5">
                            <span className="text-muted-foreground">Wrap Width</span>
                            <span className="font-medium text-foreground">{s.labelWidth || "—"} mm</span>
                          </li>
                          <li className="flex justify-between pb-1.5">
                            <span className="text-muted-foreground">Label Height</span>
                            <span className="font-medium text-foreground">{s.labelHeight || "—"} mm</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Carton Packing */}
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <Package className="h-4 w-4 text-primary" />
                      <p className="text-xs font-bold uppercase tracking-widest text-primary font-mono">
                        Packing Details (Bottles per carton)
                      </p>
                    </div>
                    
                    {(() => {
                      const packingList = Array.isArray(s.cartonPacking) ? s.cartonPacking : [];
                      if (packingList.length === 0) {
                        return <p className="text-sm text-muted-foreground italic">No packing details specified.</p>;
                      }
                      
                      return (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {packingList.map((cp: any) => (
                            <div key={cp.name} className="flex flex-col bg-background rounded-lg border border-primary/10 p-3 shadow-sm transition-colors hover:border-primary/30">
                              <div className="flex items-start justify-between gap-2 mb-2 border-b border-border/50 pb-2">
                                <span className="text-sm font-semibold text-foreground">
                                  {cp.name}
                                </span>
                                <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary whitespace-nowrap shrink-0">
                                  {cp.pcs} pcs
                                </span>
                              </div>
                              {(cp.length || cp.width || cp.height) ? (
                                <div className="grid grid-cols-3 gap-2 text-[11px]">
                                  <div>
                                    <p className="text-muted-foreground uppercase font-mono text-[9px] mb-0.5">Length</p>
                                    <p className="font-medium">{cp.length || "—"} mm</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground uppercase font-mono text-[9px] mb-0.5">Width</p>
                                    <p className="font-medium">{cp.width || "—"} mm</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground uppercase font-mono text-[9px] mb-0.5">Height</p>
                                    <p className="font-medium">{cp.height || "—"} mm</p>
                                  </div>
                                </div>
                              ) : cp.dimensions ? (
                                <p className="text-[11px] text-muted-foreground font-mono bg-surface-muted border border-border/50 px-2 py-1 rounded inline-block w-fit mt-1">
                                  {cp.dimensions}
                                </p>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              );
            })()}

            {/* Quantity */}
            <div className="mt-6">
              <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Required quantity (MOQ {product.moq})
              </label>
              <Input
                type="number"
                min={product.moq}
                step={100}
                value={qty}
                onChange={(e) => setQty(e.target.value === "" ? "" : Number(e.target.value))}
                className="mt-2 h-11 bg-surface"
              />
            </div>

            {/* CTAs */}
            <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto]">
              <Button asChild size="lg" className="h-12">
                <Link
                  href={`/quote?product=${product.slug}&size=${size}&colour=${colour}${qty ? `&qty=${qty}` : ""}`}
                >
                  Request quote for this variant
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-whatsapp/30 bg-whatsapp/10 text-whatsapp hover:bg-whatsapp/15 hover:text-whatsapp"
              >
                <a href={waLink} target="_blank" rel="noreferrer">
                  <MessageCircle className="mr-1.5 h-4 w-4" aria-hidden />
                  Ask on WhatsApp
                </a>
              </Button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Phone className="h-3.5 w-3.5" aria-hidden />
              Or call directly:
              <a href={tel(SITE.phones[0])} className="font-semibold text-foreground hover:text-primary">
                +91 {SITE.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="border-t border-border bg-surface-muted py-14">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="eyebrow">About this bottle</p>
            <h2 className="mt-2 font-display text-2xl font-bold">Product details</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{product.description}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-surface to-surface-muted p-6 md:p-8 shadow-sm h-fit">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-background border border-border/60 shadow-sm">
                <Briefcase className="h-4 w-4 text-primary" />
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-foreground">
                Ideal Applications
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.applications.map((a: any) => (
                <span 
                  key={a} 
                  className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-background px-3.5 py-2 text-sm font-medium text-foreground shadow-sm hover:border-primary/50 transition-colors"
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-background py-14">
        <div className="container-page">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold">Other bottle designs</h2>
            <Link href="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to catalogue
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <RelatedCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function RelatedCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/40"
    >
      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md bg-surface-muted">
        <img 
          src={(typeof product.image === 'string' ? product.image : (product.image as any)?.src) || "/logo.png"} 
          alt="" 
          loading="lazy" 
          className="h-full w-full object-cover" 
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="eyebrow">{product.category}</p>
        <p className="mt-1 truncate font-display text-base font-bold group-hover:text-primary">
          {product.name}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {product.sizes.length} sizes · {product.colours.length} colours
        </p>
      </div>
    </Link>
  );
}
