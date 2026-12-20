import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Phone, ShieldAlert, Truck, Droplet, Bug, Leaf, FlaskConical, Activity, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { HeroCarousel } from "@/components/hero-carousel";
import { APPLICATIONS, HERO_IMAGE } from "@/lib/sample-products";
import { getProducts } from "@/lib/data";
import { SITE, tel, whatsappGeneral } from "@/lib/site";

const QUICK_SIZES = ["1000 ML", "500 ML", "250 ML", "100 ML", "50 ML"];

const TRUST_POINTS = [
  { icon: ShieldAlert, title: "UN-Certified Quality", desc: "Chemical-grade HDPE tested for leak-proof performance." },
  { icon: Droplet, title: "100% Leak-Proof", desc: "Precision neck finishes designed specifically for toxic agrochemicals." },
  { icon: Truck, title: "Direct Factory Supply", desc: "Reliable bulk delivery anywhere in India. MOQ 1000 Nos." },
];

export default async function Home() {
  const products = await getProducts();
  const featured = products.filter((p) => p.featured);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-surface to-surface-muted">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container-page flex flex-col lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center gap-y-10 lg:gap-x-16 pt-6 pb-14 lg:pt-8 lg:pb-12">
          
          {/* Left Column (Text & Stats Grouped) */}
          <div className="flex flex-col items-start w-full gap-6 z-20">
            <div className="flex flex-col items-start w-full">
              <img 
                src="/hero-logo.png" 
                alt="Sairam Plastics Hero Logo" 
                className="h-20 sm:h-24 w-auto mb-4 object-contain" 
              />
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Sairam Plastics | India's Premier Agrochemical Packaging Partner
              </div>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Engineered for Safety.<br />
                <span className="text-primary">Built for Agrochemicals.</span>
              </h1>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              <span className="font-semibold text-foreground">Sairam Plastics</span> delivers precision HDPE packaging for agrochemicals. 100% leak-proof, chemical-resistant, and factory-direct.
            </p>

            {/* Mobile-only Static Hero Image */}
            <div className="lg:hidden flex items-center justify-center py-6 w-full h-[300px] relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[60%] bg-black/20 dark:bg-black/40 blur-[35px] rounded-[100px]" />
              <img 
                src="/hero-new.png" 
                alt="Premium Agrochemical Packaging" 
                className="max-h-full max-w-full object-contain relative z-10" 
              />
            </div>

            <div className="flex flex-row w-full gap-3 sm:w-auto">
              <Button asChild size="lg" className="h-12 px-2 sm:px-6 flex-1 sm:flex-none text-xs sm:text-sm whitespace-nowrap">
                <Link href="/products">
                  View Bottles
                  <ArrowRight className="ml-1.5 h-3 w-3 sm:h-4 sm:w-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-2 sm:px-6 flex-1 sm:flex-none text-xs sm:text-sm whitespace-nowrap">
                <Link href="/quote">Request Quote</Link>
              </Button>
            </div>

            <dl className="grid w-full max-w-lg grid-cols-2 gap-x-4 gap-y-4 border-t border-border pt-5 sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Sizes</dt>
                <dd className="mt-1 font-display text-lg font-bold text-foreground whitespace-nowrap">50ml - 1L</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Tolerance</dt>
                <dd className="mt-1 font-display text-lg font-bold text-foreground whitespace-nowrap">Zero Leak</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Material</dt>
                <dd className="mt-1 font-display text-lg font-bold text-foreground whitespace-nowrap">Virgin HDPE</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Strength</dt>
                <dd className="mt-1 font-display text-lg font-bold text-foreground whitespace-nowrap">Drop Tested</dd>
              </div>
            </dl>
          </div>

          {/* Visual Block - Desktop Carousel */}
          <div className="order-2 lg:col-start-2 relative w-[calc(100%+2rem)] sm:w-full -mx-4 sm:mx-0 z-10 lg:z-auto my-2 lg:-mt-10 xl:-mt-16">
            <div className="hidden lg:block">
              <HeroCarousel />
            </div>
          </div>

        </div>
      </section>

      {/* QUICK SIZE FINDER */}
      <section className="border-y border-border bg-surface-muted">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center overflow-hidden">
          <div className="shrink-0">
            <p className="eyebrow">Quick Navigation</p>
            <h2 className="font-display text-xl font-bold text-foreground">
              Select your required fill volume
            </h2>
          </div>
          <div className="flex w-full overflow-x-auto pb-4 -mb-4 gap-3 sm:w-auto sm:flex-wrap sm:pb-0 sm:mb-0 [&::-webkit-scrollbar]:hidden">
            {QUICK_SIZES.map((s) => (
              <Link
                key={s}
                href={`/products?size=${encodeURIComponent(s)}`}
                className="shrink-0 rounded-full border border-border bg-surface px-5 py-2 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-all hover:-translate-y-0.5 shadow-sm"
              >
                {s}
              </Link>
            ))}
            <Link
              href="/products"
              className="shrink-0 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-all shadow-sm"
            >
              Browse Catalogue →
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container-page">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Our Products</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                High-Performance Agrochemical Bottles
              </h2>
              <p className="mt-3 max-w-2xl text-base text-muted-foreground">
                Moulded with precise wall thickness and heavy-duty threading to safely contain volatile chemicals, ECs, and SLs.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline sm:inline-flex"
            >
              View Full Catalogue <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

        </div>
        <div className="w-full border-t border-border bg-surface mt-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-border w-full max-w-[960px] mx-auto">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATIONS - BENTO GRID REDESIGN */}
      <section className="border-y border-border bg-surface-muted py-16 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">Industry Specific Focus</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Trusted by leading pesticide manufacturers
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We engineer specialized packaging that meets the unique chemical and physical demands of different agricultural inputs.
              </p>
            </div>
            <Button asChild variant="outline" className="shrink-0 w-full md:w-auto">
              <Link href="/products">Explore All Categories <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* CARD 1 */}
            <Link href="/products" className="group flex flex-col rounded-[16px] sm:rounded-[24px] border border-border/50 bg-white dark:bg-surface/50 p-4 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] hover:border-primary/20 backdrop-blur-sm">
              <div className="mb-2 sm:mb-4 inline-flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-[10px] sm:rounded-[14px] bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 transition-transform duration-300 group-hover:scale-110">
                <Bug className="h-4 w-4 sm:h-6 sm:w-6" />
              </div>
              <h3 className="font-display text-xs sm:text-[19px] font-bold text-foreground">Liquid Pesticides</h3>
              <p className="mt-1 sm:mt-2 text-[10px] sm:text-[15px] leading-relaxed text-muted-foreground line-clamp-2">
                UN-certified leak-proof HDPE containers designed for toxic and highly active liquid pesticides.
              </p>
            </Link>

            {/* CARD 2 */}
            <Link href="/products" className="group flex flex-col rounded-[16px] sm:rounded-[24px] border border-border/50 bg-white dark:bg-surface/50 p-4 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] hover:border-primary/20 backdrop-blur-sm">
              <div className="mb-2 sm:mb-4 inline-flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-[10px] sm:rounded-[14px] bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 transition-transform duration-300 group-hover:scale-110">
                <Leaf className="h-4 w-4 sm:h-6 sm:w-6" />
              </div>
              <h3 className="font-display text-xs sm:text-[19px] font-bold text-foreground">Herbicides</h3>
              <p className="mt-1 sm:mt-2 text-[10px] sm:text-[15px] leading-relaxed text-muted-foreground line-clamp-2">
                Chemical-grade packaging built to withstand highly aggressive solvent-based agricultural formulas.
              </p>
            </Link>

            {/* CARD 3 */}
            <Link href="/products" className="group flex flex-col rounded-[16px] sm:rounded-[24px] border border-border/50 bg-white dark:bg-surface/50 p-4 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] hover:border-primary/20 backdrop-blur-sm">
              <div className="mb-2 sm:mb-4 inline-flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-[10px] sm:rounded-[14px] bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 transition-transform duration-300 group-hover:scale-110">
                <Droplet className="h-4 w-4 sm:h-6 sm:w-6" />
              </div>
              <h3 className="font-display text-xs sm:text-[19px] font-bold text-foreground">Liquid Fertilizers</h3>
              <p className="mt-1 sm:mt-2 text-[10px] sm:text-[15px] leading-relaxed text-muted-foreground line-clamp-2">
                Durable bottles and jerry cans for heavy, nutrient-dense soil conditioners and plant food.
              </p>
            </Link>

            {/* CARD 4 */}
            <Link href="/products" className="group flex flex-col rounded-[16px] sm:rounded-[24px] border border-border/50 bg-white dark:bg-surface/50 p-4 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] hover:border-primary/20 backdrop-blur-sm">
              <div className="mb-2 sm:mb-4 inline-flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-[10px] sm:rounded-[14px] bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400 transition-transform duration-300 group-hover:scale-110">
                <FlaskConical className="h-4 w-4 sm:h-6 sm:w-6" />
              </div>
              <h3 className="font-display text-xs sm:text-[19px] font-bold text-foreground">Bio-Stimulants</h3>
              <p className="mt-1 sm:mt-2 text-[10px] sm:text-[15px] leading-relaxed text-muted-foreground line-clamp-2">
                UV-protected opaque bottles to maintain the efficacy and shelf-life of biological crop inputs.
              </p>
            </Link>

            {/* CARD 5 */}
            <Link href="/products" className="group flex flex-col rounded-[16px] sm:rounded-[24px] border border-border/50 bg-white dark:bg-surface/50 p-4 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] hover:border-primary/20 backdrop-blur-sm">
              <div className="mb-2 sm:mb-4 inline-flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-[10px] sm:rounded-[14px] bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400 transition-transform duration-300 group-hover:scale-110">
                <Activity className="h-4 w-4 sm:h-6 sm:w-6" />
              </div>
              <h3 className="font-display text-xs sm:text-[19px] font-bold text-foreground">Fungicides</h3>
              <p className="mt-1 sm:mt-2 text-[10px] sm:text-[15px] leading-relaxed text-muted-foreground line-clamp-2">
                Precision-dosing bottles engineered for safe storage and dispensing of fungal control chemicals.
              </p>
            </Link>

            {/* CARD 6 */}
            <Link href="/products" className="group flex flex-col rounded-[16px] sm:rounded-[24px] border border-border/50 bg-white dark:bg-surface/50 p-4 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] hover:border-primary/20 backdrop-blur-sm">
              <div className="mb-2 sm:mb-4 inline-flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-[10px] sm:rounded-[14px] bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-400 transition-transform duration-300 group-hover:scale-110">
                <Layers className="h-4 w-4 sm:h-6 sm:w-6" />
              </div>
              <h3 className="font-display text-xs sm:text-[19px] font-bold text-foreground">Adjuvants</h3>
              <p className="mt-1 sm:mt-2 text-[10px] sm:text-[15px] leading-relaxed text-muted-foreground line-clamp-2">
                Reliable bulk packaging designed to prevent surfactant creep and ensure safe transportation.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* FACTORY TRUST */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/blow-molding.png"
              alt="Sairam Plastics blow moulding manufacturing line"
              width={1200}
              height={900}
              loading="lazy"
              className="col-span-2 aspect-[4/3] w-full rounded-2xl border border-border object-cover shadow-[var(--shadow-card)]"
            />
            <img
              src="/images/quality-lab.png"
              alt="Quality control laboratory"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-square w-full rounded-2xl border border-border object-cover shadow-[var(--shadow-card)]"
            />
            <img
              src="/images/warehouse.png"
              alt="Packaging and dispatch warehouse"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-square w-full rounded-2xl border border-border object-cover shadow-[var(--shadow-card)]"
            />
          </div>
          <div>
            <p className="eyebrow">Manufactured in Hyderabad</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Real factory. Real production. Zero Compromise.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Our state-of-the-art facility in Thurkayamjal, Hyderabad handles precision blow moulding, strict QC drop-tests, and bulk packaging for heavy-duty agrochemical HDPE bottles.
            </p>
            <ul className="mt-8 space-y-5">
              {TRUST_POINTS.map((t) => (
                <li key={t.title} className="flex items-start gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary shadow-sm">
                    <t.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-lg">{t.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button asChild size="lg" className="h-12 px-8">
                <Link href="/quote">Request Technical Specifications & Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAST INQUIRY BAND */}
      <section className="bg-primary py-16 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container-page flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center relative z-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-bold uppercase tracking-widest text-secondary">
              Direct Bulk Supply
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Need reliable pesticide packaging?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/90 leading-relaxed">
              Share your formula requirements, required sizes, and volume. Our technical sales team will provide a tailored quotation and timeline immediately.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap w-full lg:w-auto gap-4">
            <Button asChild size="lg" variant="secondary" className="h-14 px-8 text-base shadow-lg hover:scale-105 transition-transform w-full sm:w-auto">
              <Link href="/quote">Get Bulk Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="h-14 bg-whatsapp px-8 text-whatsapp-foreground hover:bg-whatsapp/90 shadow-lg hover:scale-105 transition-transform w-full sm:w-auto"
            >
              <a href={whatsappGeneral()} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" aria-hidden />
                WhatsApp Sales
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 border-primary-foreground/30 bg-transparent px-8 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground transition-colors w-full sm:w-auto"
            >
              <a href={tel(SITE.phones[0])}>
                <Phone className="mr-2 h-5 w-5" aria-hidden />
                {SITE.phones[0]}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
