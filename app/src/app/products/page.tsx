import { Metadata } from "next";
import { ProductsClient } from "./ProductsClient";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "HDPE Bottle Catalogue — Sairam Plastics",
  description: "Full HDPE bottle catalogue. Filter by size (50 ML to 1000 ML), colour and application. Direct-from-factory bulk supply from Hyderabad.",
  openGraph: {
    title: "HDPE Bottle Catalogue — Sairam Plastics",
    url: "/products",
    type: "website",
  },
  alternates: {
    canonical: "/products",
  }
};

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductsClient products={products} />;
}
