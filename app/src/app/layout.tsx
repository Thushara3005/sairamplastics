import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { WhatsappFab } from "@/components/layout/whatsapp-fab";
import { SplashScreen } from "@/components/splash-screen";
import { LeadPopup } from "@/components/LeadPopup";
import { SITE } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sairamplastics.com"),
  title: "Sairam Plastics | Industrial Agrochemical & Pesticide Bottles",
  description: "Premier manufacturer of HDPE bottles exclusively for pesticides, agrochemicals, and industrial liquids. UN-certified leak-proof packaging.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Sairam Plastics | Industrial Agrochemical & Pesticide Bottles",
    description: "Premier manufacturer of HDPE bottles exclusively for pesticides, agrochemicals, and industrial liquids. UN-certified leak-proof packaging.",
    url: "/",
    siteName: "Sairam Plastics",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Sairam Plastics Logo",
      }
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sairam Plastics | Industrial Agrochemical & Pesticide Bottles",
    description: "Premier manufacturer of HDPE bottles exclusively for pesticides, agrochemicals, and industrial liquids. UN-certified leak-proof packaging.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "WebSite"],
    name: SITE.name,
    url: "https://www.sairamplastics.com",
    logo: "https://www.sairamplastics.com/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+91${SITE.phones[0]}`,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: "en",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.line1,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SplashScreen />
        <SiteHeader />
        <main className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
        <WhatsappFab />
        <LeadPopup />
      </body>
    </html>
  );
}
