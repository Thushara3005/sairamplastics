import { NextResponse } from "next/server";
import { getProducts } from "@/lib/data";
import type { Product } from "@/lib/sample-products";

export async function GET() {
  try {
    return NextResponse.json(await getProducts());
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 502 });
  }
}

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as Product;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return NextResponse.json({ error: "API URL is not configured" }, { status: 503 });
    const response = await fetch(`${apiUrl}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicName: data.name, slug: data.slug, internalName: data.name }),
    });
    return new NextResponse(await response.text(), { status: response.status, headers: { "Content-Type": "application/json" } });
  } catch (error) {
    console.error("Failed to proxy product creation:", error);
    return NextResponse.json({ error: "Failed to add product" }, { status: 500 });
  }
}
