import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Droplets, Leaf, Bug, FlaskConical, Sprout, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Agrochemical Applications — Sairam Plastics",
  description: "UN-certified leak-proof HDPE packaging for liquid pesticides, herbicides, fungicides, and bio-stimulants. Direct from Hyderabad manufacturer.",
  openGraph: {
    title: "Agrochemical Applications — Sairam Plastics",
    url: "/applications",
    type: "website",
  },
  alternates: {
    canonical: "/applications",
  }
};

const APPLICATIONS = [
  {
    title: "Liquid Pesticides",
    subtitle: "EC, SL & SC Formulations",
    description: "UN-certified leak-proof HDPE containers designed for toxic and highly active liquid pesticides including Emulsifiable Concentrates (EC), Soluble Liquids (SL), and Suspension Concentrates (SC). Our bottles withstand aggressive solvents and maintain structural integrity throughout the entire supply chain.",
    features: ["Chemical-resistant HDPE walls", "Tamper-evident closures", "UN transport certified", "Drop-test approved"],
    image: "/images/app-pesticides.png",
    icon: Bug,
    accent: "bg-red-500",
    accentLight: "bg-red-50 text-red-600 border-red-200",
  },
  {
    title: "Herbicides & Weedicides",
    subtitle: "Glyphosate & Paraquat Grade",
    description: "Chemical-grade packaging built to withstand highly aggressive solvent-based agricultural formulas. Engineered with extra-thick walls and fluorinated barrier technology to prevent permeation of volatile herbicide compounds like Glyphosate and Paraquat dichloride.",
    features: ["Solvent-barrier technology", "UV-stabilized HDPE", "Anti-static formulation", "Stackable design"],
    image: "/images/app-herbicides.png",
    icon: Leaf,
    accent: "bg-green-600",
    accentLight: "bg-green-50 text-green-700 border-green-200",
  },
  {
    title: "Liquid Fertilizers",
    subtitle: "NPK & Micro-Nutrient Solutions",
    description: "Durable bottles and jerry cans for heavy, nutrient-dense soil conditioners and plant food. Designed for high-density liquid fertilizers containing suspended particles, our bottles feature wide-mouth variants for easy pouring and extra-reinforced bases for pallet stacking.",
    features: ["High-density liquid rated", "Wide-mouth options", "Reinforced base", "Pallet-stackable"],
    image: "/images/app-fertilizers.png",
    icon: Droplets,
    accent: "bg-blue-600",
    accentLight: "bg-blue-50 text-blue-600 border-blue-200",
  },
  {
    title: "Bio-Stimulants & Organics",
    subtitle: "Humic Acid & Seaweed Extracts",
    description: "UV-protected opaque bottles to maintain the efficacy and shelf-life of biological crop inputs. Our HDPE formulation blocks 99.9% of UV radiation, preserving the biological activity of sensitive organic compounds like humic acids, amino acids, and seaweed extracts.",
    features: ["UV-blocking HDPE", "Opaque formulation", "Bio-compatible materials", "Extended shelf life"],
    image: "/images/app-biostimulants.png",
    icon: Sprout,
    accent: "bg-emerald-600",
    accentLight: "bg-emerald-50 text-emerald-600 border-emerald-200",
  },
  {
    title: "Fungicides",
    subtitle: "Copper & Triazole Formulations",
    description: "Precision-dosing bottles engineered for safe storage and dispensing of fungal control chemicals. Our narrow-neck bottles are designed with calibrated pouring lips for accurate field measurement, while maintaining complete chemical inertness against copper-based and triazole fungicide formulations.",
    features: ["Calibrated pour lip", "Narrow-neck precision", "Copper-compatible", "Induction wad sealed"],
    image: "/images/app-fungicides.png",
    icon: FlaskConical,
    accent: "bg-purple-600",
    accentLight: "bg-purple-50 text-purple-600 border-purple-200",
  },
  {
    title: "Adjuvants & Surfactants",
    subtitle: "Spreaders, Stickers & Wetting Agents",
    description: "Reliable bulk packaging designed to prevent surfactant creep and ensure safe transportation. Our specially formulated HDPE resists the wicking action of surfactant molecules, preventing leakage through thread closures that commonly affects lesser packaging solutions.",
    features: ["Anti-creep thread design", "Fluorinated barrier", "Surfactant-resistant", "Bulk-ready 5L options"],
    image: "/images/app-adjuvants.png",
    icon: ShieldCheck,
    accent: "bg-amber-500",
    accentLight: "bg-amber-50 text-amber-600 border-amber-200",
  },
];

const STATS = [
  { value: "30+", label: "Years Experience" },
  { value: "500+", label: "Clients Served" },
  { value: "50M+", label: "Bottles / Year" },
  { value: "0%", label: "Leak Failures" },
];

export default function ApplicationsPage() {
  return (
    <>
      {/* HERO — Light, image-rich split layout */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-primary-soft via-surface to-white">
        <div className="container-page grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-28">
          {/* Text */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Agrochemicals Exclusively
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.08]">
              Purpose-built packaging for
              <span className="text-primary"> crop protection</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-muted-foreground leading-relaxed lg:text-lg">
              We don't make general-purpose containers. Every bottle is engineered, tested, and certified for a specific agrochemical formulation type — from volatile ECs to dense NPK solutions.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-13 px-8 text-base shadow-[var(--shadow-primary)]">
                <Link href="/products">
                  Browse All Bottles <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-13 px-8 text-base">
                <Link href="/quote">Request a Sample</Link>
              </Button>
            </div>
          </div>

          {/* Image Collage */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-12 grid-rows-6 gap-3 h-[520px]">
              <div className="col-span-7 row-span-4 rounded-2xl overflow-hidden border border-border shadow-lg">
                <img src="/images/app-pesticides.png" alt="Pesticide crop spraying" fetchPriority="high" className="w-full h-full object-cover" />
              </div>
              <div className="col-span-5 row-span-3 rounded-2xl overflow-hidden border border-border shadow-lg">
                <img src="/images/app-herbicides.png" alt="Herbicide application" fetchPriority="high" className="w-full h-full object-cover" />
              </div>
              <div className="col-span-5 row-span-3 rounded-2xl overflow-hidden border border-border shadow-lg">
                <img src="/images/app-biostimulants.png" alt="Organic farming" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="col-span-7 row-span-2 rounded-2xl overflow-hidden border border-border shadow-lg">
                <img src="/images/app-fertilizers.png" alt="Fertilizer application" loading="lazy" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="border-t border-border bg-white/60 backdrop-blur-sm">
          <div className="container-page grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col items-center py-6">
                <span className="font-display text-2xl font-extrabold text-primary lg:text-3xl">{s.value}</span>
                <p className="text-xs font-medium text-muted-foreground mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION CARDS — Alternating zigzag */}
      <section className="bg-background py-20 lg:py-28">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center mb-20">
            <p className="eyebrow">What We Package</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Specialist packaging for every chemical category
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Each bottle we manufacture is formulated and tested for a specific chemical category.
            </p>
          </div>

          <div className="space-y-28">
            {APPLICATIONS.map((app, idx) => (
              <div key={app.title} className={`grid gap-12 items-center lg:grid-cols-2 lg:gap-20 ${idx % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
                {/* Image */}
                <div className={`relative group ${idx % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                  <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-xl transition-transform duration-500 group-hover:scale-[1.02]">
                    <img src={app.image} alt={app.title} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  {/* Floating icon badge */}
                  <div className={`absolute -bottom-4 ${idx % 2 === 0 ? "right-6" : "left-6"} ${app.accent} text-white rounded-2xl p-4 shadow-xl hidden sm:flex items-center justify-center`}>
                    <app.icon className="h-7 w-7" />
                  </div>
                </div>

                {/* Content */}
                <div className={`space-y-5 ${idx % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                  <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold ${app.accentLight}`}>
                    <app.icon className="h-3.5 w-3.5" />
                    {app.subtitle}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">{app.title}</h3>
                  <p className="text-muted-foreground leading-relaxed lg:text-base">{app.description}</p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-2">
                    {app.features.map((f) => (
                      <div key={f} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                        <span className="text-sm font-medium text-foreground">{f}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4">
                    <Button asChild variant="outline" className="h-11 px-6 group/btn">
                      <Link href="/products">
                        View suitable bottles <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-border bg-gradient-to-br from-primary-soft via-surface to-white py-20 lg:py-24">
        <div className="container-page text-center max-w-3xl mx-auto">
          <p className="eyebrow">Custom Requirements</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Don't see your formulation listed?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            We manufacture custom HDPE packaging for speciality agrochemical formulations. Share your chemical compatibility requirements and our team will recommend the right specification.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="h-14 px-10 text-base shadow-[var(--shadow-primary)]">
              <Link href="/quote">Get Custom Specification Quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 px-10 text-base">
              <Link href="/contact">Talk to Technical Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
