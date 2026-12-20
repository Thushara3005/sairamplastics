import { Metadata } from "next";
import { QuoteClient } from "./QuoteClient";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Get a Quotation — Bulk HDPE Bottles | Sairam Plastics",
  description: "Request a bulk HDPE bottle quotation. Share your size, colour and quantity — our team responds quickly with pricing and availability.",
  openGraph: {
    title: "Get a Quotation — Sairam Plastics",
    url: "/quote",
    type: "website",
  },
  alternates: {
    canonical: "/quote",
  }
};

export default async function QuotePage() {
  const products = await getProducts();
  return <QuoteClient products={products} />;
}
