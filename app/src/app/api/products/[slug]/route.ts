import { NextResponse } from "next/server";
import type { Product } from "@/lib/sample-products";

async function findProductIdBySlug(slug: string) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return null;
  const response = await fetch(`${apiUrl}/products`, { cache: "no-store" });
  if (!response.ok) return null;
  const products = await response.json();
  return products.find((product: any) => product.slug === slug)?.id ?? null;
}

export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const p = await params;
    const data = (await request.json()) as Product;
    const id = await findProductIdBySlug(p.slug);
    if (!id) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await fetch(`${apiUrl}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        publicName: data.name,
        slug: data.slug,
        internalName: data.name,
        category: data.category,
        shape: data.shape,
        material: data.material,
        shortDesc: data.shortDescription,
        longDesc: data.description,
        applications: data.applications,
        moq: data.moq,
        featured: data.featured,
      }),
    });
    return new NextResponse(await response.text(), { status: response.status, headers: { "Content-Type": "application/json" } });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const p = await params;
    const id = await findProductIdBySlug(p.slug);
    if (!id) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await fetch(`${apiUrl}/products/${id}`, { method: "DELETE" });
    return new NextResponse(await response.text(), { status: response.status, headers: { "Content-Type": "application/json" } });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
