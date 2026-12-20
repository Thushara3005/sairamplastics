import { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, Building2, Calendar, ShieldCheck } from "lucide-react";
import { SITE, tel } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Sairam Plastics — Agrochemical HDPE Manufacturer",
  description: "Contact Sairam Plastics for bulk agrochemical packaging. Factory in Thurkayamjal, Hyderabad, Telangana. Request samples or get a quotation today.",
  openGraph: {
    title: "Contact Sairam Plastics - Technical Sales",
    url: "/contact",
    type: "website",
  },
  alternates: {
    canonical: "/contact",
  }
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: SITE.name,
            telephone: `+91${SITE.phones[0]}`,
            email: SITE.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: SITE.address.line1,
              addressLocality: SITE.address.city,
              addressRegion: SITE.address.state,
              addressCountry: "IN",
            },
            openingHours: "Mo-Sa 08:00-20:00",
          }),
        }}
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-border bg-surface-muted/50">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
        <div className="container-page relative py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">Factory-Direct Inquiries</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Connect with <span className="text-primary">Technical Sales</span>
            </h1>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              Have specific packaging requirements, formulation compatibility questions, or need custom moulds? Our team is available Monday to Saturday, {SITE.hours} to assist.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form + Info Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          
          {/* Left Column: Contact info & Map */}
          <div className="flex flex-col gap-10">
            
            {/* Quick Contacts Grid */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="border border-border bg-surface p-6 flex flex-col items-start">
                <div className="flex h-10 w-10 items-center justify-center border border-primary/20 bg-primary-soft text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Call Technical Sales</h3>
                <div className="mt-2 space-y-1">
                  {SITE.phones.map((p) => (
                    <a key={p} href={tel(p)} className="block font-display text-lg font-bold text-foreground hover:text-primary transition-colors">
                      +91 {p.slice(0, 5)} {p.slice(5)}
                    </a>
                  ))}
                </div>
              </div>

              <div className="border border-border bg-surface p-6 flex flex-col items-start">
                <div className="flex h-10 w-10 items-center justify-center border border-primary/20 bg-primary-soft text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Email Specification</h3>
                <a href={`mailto:${SITE.email}`} className="mt-2 block font-display text-base font-bold text-foreground hover:text-primary transition-colors break-all">
                  {SITE.email}
                </a>
              </div>
            </div>

            {/* Factory Details */}
            <div className="border border-border bg-surface p-6 flex flex-col gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">Our Location</p>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground">Hyderabad Manufacturing Facility</h3>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Registered Address</p>
                    <address className="not-italic text-sm text-foreground mt-1 leading-relaxed">
                      {SITE.address.line1}, {SITE.address.city},<br />
                      {SITE.address.district}, {SITE.address.state} - 500 018
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Building2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Facility Capabilities</p>
                    <p className="text-sm text-foreground mt-1 leading-relaxed">
                      15,000 sq.ft blow moulding floor equipped with multi-layer extrusion technology and an on-site quality testing lab.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Office Hours</p>
                    <p className="text-sm text-foreground mt-1 font-bold">
                      Mon – Sat: 8:00 AM – 8:00 PM <span className="font-medium text-muted-foreground">(Sunday Closed)</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed (Keyless Public Embed) */}
            <div className="border border-border bg-surface p-2 h-[350px]">
              <iframe
                src={`https://maps.google.com/maps?q=${encodeURIComponent(`${SITE.address.line1}, ${SITE.address.city}, ${SITE.address.state}`)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sairam Plastics Factory Location"
              />
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-24">
            <ContactForm />
            
            {/* Quick trust badges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-border bg-surface/50 p-4 flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="font-display text-xs font-bold text-foreground">UN Certified</p>
                  <p className="text-[10px] text-muted-foreground">Complies with international rules</p>
                </div>
              </div>
              <div className="border border-border bg-surface/50 p-4 flex items-center gap-3">
                <Calendar className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="font-display text-xs font-bold text-foreground">Fast Quotes</p>
                  <p className="text-[10px] text-muted-foreground">Response in 2 business hours</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
