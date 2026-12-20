import Link from "next/link";
import { SITE, tel, whatsappGeneral } from "@/lib/site";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";

const PRODUCT_LINKS = [
  { label: "Round Bottles", href: "/products" },
  { label: "Square Jerry Cans", href: "/products" },
  { label: "Narrow Neck Bottles", href: "/products" },
  { label: "Wide Mouth Bottles", href: "/products" },
  { label: "Custom Sizes", href: "/quote" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/why-sairam" },
  { label: "Applications", href: "/applications" },
  { label: "Why Sairam", href: "/why-sairam" },
  { label: "Contact", href: "/contact" },
  { label: "Get a Quote", href: "/quote" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      {/* Main Footer */}
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-10 sm:gap-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
        {/* Brand Column */}
        <div className="col-span-2 lg:col-span-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Sairam Plastics Logo"
              className="h-10 sm:h-12 w-auto brightness-0 invert opacity-90"
            />
          </div>
          <p className="mt-4 sm:mt-5 max-w-sm text-xs sm:text-sm leading-relaxed text-background/60">
            India's trusted manufacturer of industrial-grade HDPE bottles for the agrochemical sector.
            30+ years of precision packaging from our facility in Hyderabad, Telangana.
          </p>

          {/* WhatsApp CTA */}
          <a
            href={whatsappGeneral()}
            target="_blank"
            rel="noreferrer"
            className="mt-5 sm:mt-6 inline-flex items-center gap-2 rounded-lg bg-whatsapp px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold text-whatsapp-foreground hover:bg-whatsapp/90 transition-all hover:scale-105 shadow-lg"
          >
            <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Products */}
        <div className="col-span-1 lg:col-span-2">
          <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-background/40">Products</h4>
          <ul className="mt-3 sm:mt-5 space-y-2 sm:space-y-3">
            {PRODUCT_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-[13px] sm:text-sm text-background/60 hover:text-background transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="col-span-1 lg:col-span-2">
          <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-background/40">Company</h4>
          <ul className="mt-3 sm:mt-5 space-y-2 sm:space-y-3">
            {COMPANY_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-[13px] sm:text-sm text-background/60 hover:text-background transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-2 lg:col-span-4">
          <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-background/40">Get in Touch</h4>
          <ul className="mt-3 sm:mt-5 space-y-3 sm:space-y-4">
            {SITE.phones.map((p) => (
              <li key={p}>
                <a href={tel(p)} className="flex items-center gap-2.5 sm:gap-3 text-[13px] sm:text-sm text-background/60 hover:text-background transition-colors group">
                  <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary shrink-0" />
                  <span className="font-medium">+91 {p.slice(0, 5)} {p.slice(5)}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 sm:gap-3 text-[13px] sm:text-sm text-background/60 hover:text-background transition-colors">
                <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary shrink-0" />
                <span className="break-all">{SITE.email}</span>
              </a>
            </li>
            <li>
              <div className="flex items-start gap-2.5 sm:gap-3 text-[13px] sm:text-sm text-background/60">
                <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary shrink-0 mt-0.5" />
                <address className="not-italic leading-relaxed">
                  {SITE.address.line1}<br />
                  {SITE.address.city}, {SITE.address.district}<br />
                  {SITE.address.state}, {SITE.address.country}
                </address>
              </div>
            </li>
          </ul>

          <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-background/10">
            <div className="flex gap-6 sm:gap-8">
              <div>
                <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-background/30">Hours</p>
                <p className="mt-1 text-xs sm:text-sm font-bold text-background/80">{SITE.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-page flex flex-col items-start justify-between gap-2 sm:gap-3 py-4 sm:py-6 text-[10px] sm:text-xs text-background/40 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Sairam Plastics. All rights reserved.</span>
          <div className="flex gap-4 sm:gap-6 flex-wrap">
            <span>Manufactured in Telangana, India</span>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE.address.line1}, ${SITE.address.city}`)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-background/70 transition-colors">
              View on Maps <ArrowUpRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

