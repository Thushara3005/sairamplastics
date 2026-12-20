"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X, Mail, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { SITE, tel } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/home", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/applications", label: "Applications" },
  { href: "/why-sairam", label: "Why Sairam" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md flex flex-col">
        <div className="hidden bg-primary/95 text-primary-foreground text-xs md:block">
          <div className="container-page flex w-full items-center justify-between py-2.5">
            <div className="flex items-center gap-6">
              <a href={tel(SITE.phones[0])} className="flex items-center gap-2 hover:text-white/80 transition-colors">
                <Phone className="h-3.5 w-3.5" />
                +91 {SITE.phones[0].slice(0, 5)} {SITE.phones[0].slice(5)}
              </a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-white/80 transition-colors">
                <Mail className="h-3.5 w-3.5" />
                {SITE.email}
              </a>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <MapPin className="h-3.5 w-3.5" />
              {SITE.address.city}, {SITE.address.state} - 500 018
            </div>
          </div>
        </div>
        <div className="container-page flex h-16 w-full items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-8 shrink-0">
            <Link href="/products" className="flex items-center gap-2.5" aria-label={SITE.name}>
              <img src="/hero-logo.png" alt="Sairam Plastics Logo" className="h-10 w-auto" />
              <span className="font-bold text-lg md:hidden">Sairam Plastics</span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {NAV.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                      isActive ? "text-primary font-semibold" : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={tel(SITE.phones[0])}
              className="hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-foreground hover:text-primary md:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {SITE.phones[0]}
            </a>
            <Button asChild size="sm" className="h-10 hidden md:inline-flex">
              <Link href="/quote">Get a Quote</Link>
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop */}
      {open && (
        <div 
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Menu Slide-in Panel */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-border bg-background p-6 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden flex flex-col overflow-y-auto",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between mb-8 shrink-0">
          <img src="/hero-logo.png" alt="Sairam Plastics Logo" className="h-8 w-auto" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-md bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {NAV.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center rounded-lg px-4 py-3 text-base font-semibold transition-all",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          
          <Button asChild className="mt-6 w-full h-12 text-base font-semibold shadow-md">
            <Link href="/quote" onClick={() => setOpen(false)}>
              Get a Bulk Quote
            </Link>
          </Button>
        </nav>

        {/* Company Contact Info inside Menu (Moved Below Nav) */}
        <div className="mt-8 rounded-xl bg-primary/5 p-4 border border-primary/10 shrink-0">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3">Contact Us</h4>
          <div className="flex flex-col gap-3">
            <a href={tel(SITE.phones[0])} className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold">{SITE.phones[0]}</span>
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium">{SITE.email}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
