import { cache } from "react";
import type { Product } from "./sample-products";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getProducts = cache(async (): Promise<Product[]> => {
  try {
    // Fetch both resources together and briefly cache the public catalogue.
    const [res, cartonRes] = await Promise.all([
      fetch(`${API_URL}/products`, { next: { revalidate: 30 } }),
      fetch(`${API_URL}/carton-boxes`, { next: { revalidate: 30 } }).catch((error) => {
        console.error("Failed to fetch carton boxes", error);
        return null;
      }),
    ]);
    if (!res.ok) {
      const errorText = await res.text();
      console.error("Failed to fetch products from backend:", res.status, errorText);
      throw new Error(`Failed to fetch products from backend (Status: ${res.status})`);
    }
    const data = await res.json();
    
    // Map carton IDs to their details when that endpoint is available.
    const cartonsMap: Record<string, any> = {};
    if (cartonRes?.ok) {
      const cartons = await cartonRes.json();
      cartons.forEach((c: any) => {
        cartonsMap[c.id] = c;
      });
    }
    
    return data.map((p: any) => {
      const primaryImage = p.images?.find((i: any) => i.isPrimary) || p.images?.[0];
      
      return {
        slug: p.slug,
        name: p.publicName || p.internalName,
        shape: p.shape,
        material: p.material,
        shortDescription: p.shortDesc || "",
        description: p.longDesc || "",
        applications: p.applications || [],
        moq: p.moq || 1000,
        image: primaryImage?.storagePath || primaryImage?.url || "",
        gallery: p.images?.map((i: any) => i.storagePath || i.url) || [],
      sizes: p.sizes?.map((s: any) => {
        let mappedCartonPacking: any[] = [];
        if (s.cartonPacking) {
          for (const [k, v] of Object.entries(s.cartonPacking)) {
            const cartonData = cartonsMap[k];
            let dimensions = null;
            if (cartonData && cartonData.length && cartonData.width && cartonData.height) {
              dimensions = `${cartonData.length}x${cartonData.width}x${cartonData.height} mm`;
            }
            mappedCartonPacking.push({
              name: cartonData?.name || k,
              dimensions,
              length: cartonData?.length || null,
              width: cartonData?.width || null,
              height: cartonData?.height || null,
              pcs: v as number
            });
          }
        }

        return {
          id: s.id,
          label: s.displayName,
          capacityMl: s.capacityUnit === 'L' ? s.capacityValue * 1000 : s.capacityValue,
          capacityValue: s.capacityValue,
          capacityUnit: s.capacityUnit,
          height: s.height,
          width: s.width,
          neckSize: s.neckSize,
          weight: s.weight,
          labelHeight: s.labelHeight,
          labelWidth: s.labelWidth,
          cartonPacking: mappedCartonPacking
        };
      }) || [],
      colours: p.colours?.map((c: any) => ({ id: c.id, name: c.name, hex: c.hex })) || [],
      featured: p.featured || false,
      category: p.category || "Round",
      variants: p.variants || [],
      imagesData: p.images || [],
    };
  });
  } catch (error) {
    console.error("Backend fetch failed. Error:", String(error));
    throw error;
  }
});

function getDummyProducts(): Product[] {
  return [
    {
      slug: "agro-round",
      name: "Agro Round Bottle",
      shape: "Round",
      material: "HDPE",
      shortDescription: "Standard round bottle for liquid pesticides.",
      description: "A durable UN-certified bottle designed for various agrochemical applications.",
      applications: ["Liquid Pesticides", "Herbicides & Weedicides"],
      moq: 1000,
      image: "/images/product-placeholder.png",
      gallery: [],
      sizes: [
        { label: "100 ML", capacityMl: 100, capacityValue: 100, capacityUnit: "ML" } as any,
        { label: "250 ML", capacityMl: 250, capacityValue: 250, capacityUnit: "ML" } as any,
        { label: "500 ML", capacityMl: 500, capacityValue: 500, capacityUnit: "ML" } as any,
        { label: "1 L", capacityMl: 1000, capacityValue: 1, capacityUnit: "L" } as any
      ],
      colours: [
        { name: "White", hex: "#FFFFFF" },
        { name: "Yellow", hex: "#FACC15" },
        { name: "Green", hex: "#22C55E" }
      ],
      featured: true,
      category: "Round",
    },
    {
      slug: "agro-square",
      name: "Agro Square Container",
      shape: "Square",
      material: "HDPE",
      shortDescription: "Heavy-duty square container for fertilizers.",
      description: "Designed for compact storage and optimal palletization.",
      applications: ["Liquid Fertilizers"],
      moq: 1000,
      image: "/images/product-placeholder.png",
      gallery: [],
      sizes: [
        { label: "500 ML", capacityMl: 500, capacityValue: 500, capacityUnit: "ML" } as any,
        { label: "1 L", capacityMl: 1000, capacityValue: 1, capacityUnit: "L" } as any,
        { label: "5 L", capacityMl: 5000, capacityValue: 5, capacityUnit: "L" } as any
      ],
      colours: [
        { name: "White", hex: "#FFFFFF" },
        { name: "Blue", hex: "#3B82F6" }
      ],
      featured: true,
      category: "Square",
    }
  ];
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug);
}
