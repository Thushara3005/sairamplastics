"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/sample-products";
import { whatsappForProduct } from "@/lib/site";
import { cn } from "@/lib/utils";
import { CldImage } from "next-cloudinary";
import { useState } from "react";

import { ExpandableText } from "@/components/expandable-text";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const [imgError, setImgError] = useState(false);
  const sizeRange = `${product.sizes[0]?.label} – ${product.sizes[product.sizes.length - 1]?.label}`;
  const visibleColours = product.colours.slice(0, 5);
  const remainingColours = product.colours.length - visibleColours.length;

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden border-r border-b border-border bg-surface shadow-none transition-all duration-300 hover:bg-surface-muted/50",
        className,
      )}
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="aspect-square overflow-hidden bg-surface-muted relative">
          {(() => {
            const imgStr = typeof product.image === 'string' ? product.image : (product.image as any)?.src;
            const src = imgError ? "/logo.png" : (imgStr || "/logo.png");
            const isCloudinary = src && !src.startsWith('/') && !src.startsWith('http') && !src.startsWith('data:') && !src.startsWith('local_');
            
            if (isCloudinary && !imgError) {
              return (
                <CldImage 
                  src={src} 
                  alt={product.name} 
                  width={500} 
                  height={500} 
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]" 
                  onError={() => setImgError(true)}
                />
              );
            }
            
            return (
              <img
                src={src}
                alt={product.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith('/logo.png')) {
                    setImgError(true);
                  }
                }}
              />
            );
          })()}
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 sm:gap-3 p-3 sm:p-4">
        <div className="flex items-start justify-between gap-1 sm:gap-2">
          <div className="min-w-0 flex-1">
            <p className="eyebrow text-[9px] sm:text-[10px]">{product.category}</p>
            <h3 className="mt-0.5 sm:mt-1 truncate font-display text-sm sm:text-base font-bold text-foreground">
              <Link href={`/products/${product.slug}`} className="hover:text-primary">
                {product.name}
              </Link>
            </h3>
          </div>
          <span className="shrink-0 rounded-full border border-primary/20 bg-primary/5 px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-bold text-primary self-start shadow-sm backdrop-blur-sm">
            {product.material.split(" ")[0]}
          </span>
        </div>

        <div className="hidden sm:block">
          <ExpandableText text={product.shortDescription} maxLines={2} textClassName="text-sm text-muted-foreground" />
        </div>

        <dl className="grid grid-cols-2 gap-2 sm:gap-3 text-[10px] sm:text-xs">
          <div>
            <dt className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground">Sizes</dt>
            <dd className="mt-0.5 font-semibold text-foreground truncate">{sizeRange}</dd>
          </div>
          <div>
            <dt className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground">MOQ</dt>
            <dd className="mt-0.5 font-semibold text-foreground truncate">{product.moq.toLocaleString()} Nos</dd>
          </div>
        </dl>

        <div className="flex items-center gap-1.5 sm:gap-2 mt-auto pt-1 sm:pt-0">
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground hidden sm:inline">Colours</span>
          <div className="flex items-center gap-1 sm:gap-1.5">
            {visibleColours.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3 w-3 sm:h-4 sm:w-4 rounded-full border border-border shadow-inner"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            {remainingColours > 0 && (
              <span className="text-[9px] sm:text-[10px] font-semibold text-muted-foreground">+{remainingColours}</span>
            )}
          </div>
        </div>

        <div className="mt-2 sm:mt-auto grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-1.5 sm:gap-2 pt-1 sm:pt-2 border-t border-border sm:border-t-0">
          <Button asChild size="sm" className="h-8 sm:h-10 w-full text-[11px] sm:text-sm px-2">
            <Link href={`/products/${product.slug}`}>
              Explore
              <ArrowUpRight className="ml-1 h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden />
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="h-8 sm:h-10 w-full sm:w-10 border-whatsapp/30 text-whatsapp hover:bg-whatsapp/10 hover:text-whatsapp px-0 justify-center">
            <a
              href={whatsappForProduct({ productName: product.name })}
              target="_blank"
              rel="noreferrer"
              aria-label={`Ask about ${product.name} on WhatsApp`}
            >
              <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1.5 sm:mr-0" aria-hidden />
              <span className="sm:hidden font-semibold text-[11px]">WhatsApp</span>
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}

