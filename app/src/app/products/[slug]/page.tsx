import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/data";
import { SITE } from "@/lib/site";
import { ProductClient } from "./ProductClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const product = await getProductBySlug(params.slug);
  
  if (!product) {
    return {
      title: "Product not found",
      robots: "noindex",
    };
  }

  const title = `${product.name} — Sairam Plastics`;
  const desc = product.shortDescription;

  return {
    title,
    description: desc,
    openGraph: {
      title,
      description: desc,
      type: "website",
      url: `/products/${params.slug}`,
    },
    alternates: {
      canonical: `/products/${params.slug}`,
    }
  };
}

export default async function ProductPage(props: Props) {
  const params = await props.params;
  const product = await getProductBySlug(params.slug);
  const products = await getProducts();

  if (!product) {
    notFound();
  }
  
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Product",
              name: product.name,
              description: product.shortDescription,
              category: product.category,
              brand: { "@type": "Brand", name: SITE.name },
              material: product.material,
              url: `https://www.sairamplastics.com/products/${product.slug}`,
              ...(product.image ? { image: product.image } : {}),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.sairamplastics.com/"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Products",
                  "item": "https://www.sairamplastics.com/products"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": product.name,
                  "item": `https://www.sairamplastics.com/products/${product.slug}`
                }
              ]
            }
          ]),
        }}
      />
      <ProductClient product={product} related={related} />
    </>
  );
}
