import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Factory, Beaker, Truck, ClipboardCheck, PhoneCall, Award, Recycle, Users, Zap, Clock, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Why Sairam Plastics — Premier Agrochemical Packaging Manufacturer",
  description: "Direct manufacturer of UN-certified HDPE bottles for the agrochemical industry in Hyderabad. Leak-proof guarantees, robust quality control, MOQ 1000 Nos.",
  openGraph: {
    title: "Why Sairam Plastics - Agrochemical Packaging",
    url: "/why-sairam",
    type: "website",
  },
  alternates: {
    canonical: "/why-sairam",
  }
};

const DIFFERENTIATORS = [
  {
    icon: Factory,
    title: "Direct from Manufacturer",
    desc: "Zero middlemen. You deal directly with our 15,000 sq.ft production facility in Thurkayamjal, Hyderabad. This means true factory pricing with no distributor markup — savings of 15-25% compared to traders.",
    stat: "15-25%",
    statLabel: "Cost Savings",
  },
  {
    icon: ShieldCheck,
    title: "UN-Certified HDPE Grade",
    desc: "Our HDPE formulation is engineered to UN transport standards. Every bottle is drop-tested from 1.2 metres and stress-crack tested to withstand the harshest solvent-based pesticide formulations.",
    stat: "1.2m",
    statLabel: "Drop Test Height",
  },
  {
    icon: Beaker,
    title: "Zero-Leak Technology",
    desc: "Precision-moulded neck threads guarantee 100% leak-proof sealing with induction wads and tamper-evident caps. Our thread tolerance of ±0.05mm ensures a perfect seal every single time.",
    stat: "±0.05mm",
    statLabel: "Thread Tolerance",
  },
  {
    icon: Truck,
    title: "Bulk Supply Ready",
    desc: "MOQ just 1,000 units. We maintain strategic raw material inventory to ensure rapid production cycles. Capable of dispatching up to 50,000 bottles per day across India.",
    stat: "50K",
    statLabel: "Daily Capacity",
  },
  {
    icon: ClipboardCheck,
    title: "Rigorous QC Standards",
    desc: "Every batch undergoes a 7-point quality inspection: weight variance check, wall thickness measurement, drop test, leak test, neck dimension verification, colour consistency check, and visual defect scan.",
    stat: "7-Point",
    statLabel: "QC Inspection",
  },
  {
    icon: PhoneCall,
    title: "Fast Technical Support",
    desc: "Direct consultation with our technical sales team — no call centres, no waiting. Share your formulation type and get the right specification within 2 hours during business hours.",
    stat: "<2hrs",
    statLabel: "Response Time",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Material Selection",
    desc: "We source only virgin HDPE granules from IOCL and Reliance — no recycled content that could compromise chemical resistance.",
    icon: BadgeCheck,
    image: "/images/step1_material_hdpe.png",
  },
  {
    step: "02",
    title: "Precision Blow Moulding",
    desc: "Advanced extrusion blow moulding machines produce bottles with uniform wall thickness and consistent weight across every production run.",
    icon: Zap,
    image: "/images/step2_blow_moulding.png",
  },
  {
    step: "03",
    title: "Quality Testing",
    desc: "Each batch is rigorously tested: drop tests, leak pressure tests, wall thickness measurements, and visual inspection before dispatch.",
    icon: Beaker,
    image: "/images/step3_quality_testing.png",
  },
  {
    step: "04",
    title: "Packaging & Dispatch",
    desc: "Bottles are carefully packed in corrugated cartons and stretch-wrapped on pallets for safe transit. Pan-India logistics with tracking.",
    icon: Truck,
    image: "/images/step4_packaging.png",
  },
];

const CERTIFICATIONS = [
  { label: "HDPE Virgin Grade", value: "100% Virgin IOCL/Reliance" },
  { label: "Drop Test", value: "1.2m Free-Fall Certified" },
  { label: "Leak Test", value: "Zero Defect Guarantee" },
  { label: "GST Registration", value: SITE.gst },
  { label: "Production Capacity", value: "50,000 Bottles/Day" },
  { label: "MOQ", value: "1,000 Units Minimum" },
];

export default function WhyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container-page relative py-20 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">Why Choose Us</p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Uncompromising quality for
                <span className="text-primary"> hazardous liquids.</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Pesticide packaging isn't about aesthetics — it's about safety, regulatory compliance, and total structural integrity. We've been manufacturing heavy-duty HDPE bottles for over 30 years from our facility in Hyderabad.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="h-13 px-8 text-base">
                  <Link href="/quote">Request a Technical Quote</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-13 px-8 text-base">
                  <Link href="/contact">Visit Our Factory</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-border shadow-xl">
                <img src="/images/blow-molding.png" alt="Our blow moulding facility" fetchPriority="high" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground rounded-2xl p-6 shadow-xl hidden lg:block">
                <span className="font-display text-4xl font-extrabold block">30+</span>
                <span className="text-sm font-medium text-primary-foreground/80">Years of Manufacturing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-background py-20 lg:py-28">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <p className="eyebrow">Our Advantages</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              6 reasons agrochemical companies trust Sairam
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIATORS.map((d) => (
              <div key={d.title} className="group relative rounded-2xl border border-border bg-surface p-8 transition-all hover:border-primary/50 hover:shadow-lg overflow-hidden">
                <div className="absolute top-6 right-6 text-right">
                  <span className="font-display text-2xl font-extrabold text-primary">{d.stat}</span>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{d.statLabel}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary transition-transform group-hover:scale-110">
                  <d.icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold pr-20">{d.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Experience */}
      <section className="relative bg-zinc-950 text-white py-24 lg:py-32 overflow-hidden">
        {/* Architectural grid background */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        <div className="container-page relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Column 1: Title and Name */}
            <div className="lg:col-span-4 xl:col-span-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-12 bg-primary"></div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-primary">Leadership</span>
                </div>
                <h2 className="font-display text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.1]">
                  Engineered <br className="hidden xl:block"/> By Experience.
                </h2>
              </div>
              
              <div className="mt-12 lg:mt-0 pt-8 border-t border-white/10">
                <p className="font-mono text-xs text-white/50 uppercase tracking-widest mb-2">Founder & Managing Director</p>
                <p className="text-xl font-bold tracking-wide">The Founder</p>
              </div>
            </div>

            {/* Column 2: Founder Image */}
            <div className="lg:col-span-8 xl:col-span-4 relative h-[400px] xl:h-auto border border-white/10 p-3 bg-white/5">
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10 pointer-events-none"></div>
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
                alt="Founder of Sairam Plastics" 
                className="w-full h-full object-cover grayscale contrast-125 brightness-90"
              />
              {/* Crosshair accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
            </div>

            {/* Column 3: Quote and Stats */}
            <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-center xl:pl-10 mt-8 xl:mt-0">
              <div className="relative">
                {/* Decorative quote mark */}
                <div className="absolute -top-12 -left-6 text-[100px] text-white/5 font-serif leading-none select-none">"</div>
                
                <p className="relative z-10 text-xl lg:text-2xl lg:leading-[1.5] font-light text-white/90">
                  <strong className="font-bold text-white">Three decades</strong> of hands-on manufacturing expertise have taught us one undeniable truth: in the agrochemical industry, <strong className="font-bold text-white">packaging is the first line of defence</strong>. We built Sairam Plastics not to be the largest, but to be the most structurally uncompromising blow moulding facility in India.
                </p>
              </div>

              {/* Industrial Metrics */}
              <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 gap-8">
                <div className="relative pl-5">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                  <span className="block font-display text-4xl font-black text-white">30<span className="text-primary">+</span></span>
                  <span className="block mt-2 font-mono text-xs text-white/50 uppercase tracking-widest">Years of Expertise</span>
                </div>
                <div className="relative pl-5">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                  <span className="block font-display text-4xl font-black text-white">0</span>
                  <span className="block mt-2 font-mono text-xs text-white/50 uppercase tracking-widest">Compromises</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="border-y border-border bg-surface-muted py-20 lg:py-28">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <p className="eyebrow">Our Process</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              From raw material to your filling line
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              A vertically integrated process ensures quality control at every stage.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="group relative flex flex-col bg-background border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                  <img 
                    src={step.image} 
                    alt={step.title} 
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105" 
                  />
                  <div className="absolute top-4 left-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl bg-background text-primary shadow-md">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div className="absolute bottom-0 right-0 z-20 bg-primary text-primary-foreground px-4 py-2 rounded-tl-xl font-display font-bold text-sm">
                    STEP {step.step}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow text-left">
                  <h3 className="font-display text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-grow">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Images + Certifications */}
      <section className="bg-background py-20 lg:py-28">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-border shadow-md">
                <img src="/images/quality-lab.png" alt="Quality control laboratory" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-border shadow-md mt-8">
                <img src="/images/warehouse.png" alt="Packaging warehouse" loading="lazy" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Certifications Table */}
            <div className="flex flex-col justify-center">
              <p className="eyebrow">Specifications & Certifications</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
                Built to industrial standards
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Every bottle leaving our facility meets or exceeds the following industry benchmarks and regulatory requirements.
              </p>
              <div className="mt-8 divide-y divide-border border border-border rounded-2xl overflow-hidden">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.label} className="flex items-center justify-between px-6 py-4 bg-surface hover:bg-primary-soft/30 transition-colors">
                    <span className="text-sm font-medium text-muted-foreground">{cert.label}</span>
                    <span className="text-sm font-bold text-foreground">{cert.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-primary py-20 lg:py-24">
        <div className="container-page text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to secure your supply chain?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 leading-relaxed">
            Join 500+ agrochemical companies who trust Sairam Plastics for their packaging needs.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="h-14 px-10 text-base bg-white text-primary hover:bg-white/90">
              <Link href="/quote">Request Technical Specification & Quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 px-10 text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link href="/contact">Contact Sales Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
