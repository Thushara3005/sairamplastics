"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, ShieldCheck, Clock, Truck } from "lucide-react";
import { useState, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Product } from "@/lib/sample-products";
import { whatsappForProduct, SITE } from "@/lib/site";

const TRUST_BADGES = [
  { icon: ShieldCheck, text: "UN-Certified Packaging" },
  { icon: Clock, text: "Response in < 2 Hours" },
  { icon: Truck, text: "Pan-India Dispatch" },
];

function QuoteForm({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const searchProduct = searchParams.get("product") || undefined;
  const searchSize = searchParams.get("size") || undefined;
  const searchColour = searchParams.get("colour") || undefined;
  const searchQty = searchParams.get("qty");

  const preselected = searchProduct ? products.find(p => p.slug === searchProduct) : undefined;

  const [productSlug, setProductSlug] = useState(preselected?.slug ?? "");
  const [size, setSize] = useState(searchSize ?? "");
  const [colour, setColour] = useState(searchColour ?? "");
  const [qty, setQty] = useState<number | "">(searchQty ? Number(searchQty) : 1000);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const product = productSlug ? products.find(p => p.slug === productSlug) : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="bg-background py-20">
        <div className="container-page max-w-2xl">
          <div className="rounded-3xl border border-border bg-surface p-12 text-center shadow-lg">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg">
              <CheckCircle2 className="h-8 w-8" aria-hidden />
            </div>
            <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight">
              Quotation request received!
            </h1>
            <p className="mt-3 text-muted-foreground text-lg">
              Our team will contact you within 2 business hours with a detailed quotation. For even faster response, continue on WhatsApp.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="h-13 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 shadow-lg"
              >
                <a
                  href={whatsappForProduct({
                    productName: product?.name ?? "HDPE Bottle",
                    size,
                    colour,
                    quantity: qty || undefined,
                  })}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" aria-hidden />
                  Continue on WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13">
                <Link href="/products">Browse more products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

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
          {/* Main Form */}
          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-[2rem] border border-border/50 bg-surface/90 p-6 sm:p-10 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_16px_60px_-15px_rgba(0,0,0,0.1)]"
          >
            <div className="pointer-events-none absolute -inset-px rounded-[2rem] border border-white/20 dark:border-white/10" />
            <h2 className="font-display text-lg font-bold mb-6 text-foreground/90 border-b border-border pb-3">Product Requirements</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Product" required>
                <div className="relative">
                  <select
                    required
                    value={productSlug}
                    onChange={(e) => setProductSlug(e.target.value)}
                    className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border cursor-pointer appearance-none shadow-sm"
                  >
                    <option value="" disabled>Select a bottle...</option>
                    {products.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.name} — {p.category}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">▼</div>
                </div>
              </Field>

              <Field label="Size" required>
                <div className="relative">
                  <select
                    required
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border cursor-pointer appearance-none shadow-sm"
                    disabled={!product}
                  >
                    <option value="">{product ? "Select size" : "Pick a product first"}</option>
                    {product?.sizes.map((s) => (
                      <option key={s.label} value={s.label}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">▼</div>
                </div>
              </Field>

              <Field label="Colour">
                <div className="relative">
                  <select
                    value={colour}
                    onChange={(e) => setColour(e.target.value)}
                    className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border cursor-pointer appearance-none shadow-sm"
                    disabled={!product}
                  >
                    <option value="">Any / discuss later</option>
                    {product?.colours.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">▼</div>
                </div>
              </Field>

              <Field label="Quantity (Nos)" required>
                <Input
                  type="number"
                  required
                  min={1}
                  step={1}
                  value={qty}
                  onChange={(e) => setQty(e.target.value === "" ? "" : Number(e.target.value))}
                  className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm"
                />
              </Field>
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <h2 className="font-display text-lg font-bold mb-6 text-foreground/90 border-b border-border pb-3">Your Details</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" required>
                  <Input required value={name} onChange={(e) => setName(e.target.value)} className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm" maxLength={100} />
                </Field>

                <Field label="Company name (optional)">
                  <Input value={company} onChange={(e) => setCompany(e.target.value)} className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm" maxLength={120} />
                </Field>

                <Field label="Phone number" required>
                  <Input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm"
                    placeholder="+91"
                    maxLength={20}
                  />
                </Field>

                <Field label="City / location" required>
                  <Input required value={city} onChange={(e) => setCity(e.target.value)} className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm" maxLength={80} />
                </Field>
              </div>
            </div>

            <div className="mt-5">
              <Field label="Additional requirements (optional)">
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  maxLength={500}
                  className="w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 p-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm resize-y"
                  placeholder="Custom colour, timeline, dispatch location, chemical compatibility notes..."
                />
              </Field>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 border-t border-border pt-6">
              <Button type="submit" size="lg" className="h-12 w-full sm:w-auto sm:px-12 text-base rounded-xl transition-all duration-200 shadow-lg shadow-primary/20 hover:shadow-primary/30">
                Submit Quote Request
              </Button>
              <p className="text-xs text-muted-foreground text-center sm:text-left">
                By submitting, you agree to be contacted about this inquiry.
              </p>
            </div>
          </form>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-24 self-start">
            {/* Quick Contact */}
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-muted-foreground">Need Immediate Help?</h3>
              <div className="mt-4 space-y-3">
                {SITE.phones.map((p) => (
                  <a key={p} href={`tel:+91${p}`} className="flex items-center gap-3 text-foreground hover:text-primary transition-colors text-sm font-medium">
                    📞 +91 {p.slice(0, 5)} {p.slice(5)}
                  </a>
                ))}
              </div>
              <a
                href="https://wa.me/918885038248"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 py-2.5 text-sm font-bold text-whatsapp-foreground hover:bg-whatsapp/90 transition-all shadow-md"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Quick Inquiry
              </a>
            </div>

            {/* Info Box */}
            <div className="rounded-2xl border border-border bg-primary-soft/30 p-6">
              <h3 className="font-display text-sm font-bold">What happens next?</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-primary shrink-0">1.</span>
                  Our technical team reviews your requirements
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-primary shrink-0">2.</span>
                  We recommend the right bottle specification
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-primary shrink-0">3.</span>
                  You receive pricing with lead time (within 2 hrs)
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-primary shrink-0">4.</span>
                  Sample dispatch (if needed) within 48 hours
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block group">
      <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/70 transition-colors group-focus-within:text-primary">
        {label} {required && <span className="text-destructive">*</span>}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

export function QuoteClient({ products }: { products: Product[] }) {
  return (
    <Suspense fallback={<div className="p-20 text-center text-muted-foreground">Loading quotation form...</div>}>
      <QuoteForm products={products} />
    </Suspense>
  );
}
