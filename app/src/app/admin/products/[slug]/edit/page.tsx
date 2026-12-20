import { ProductForm } from "@/components/admin/ProductForm";
import { getProductBySlug } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function EditProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await params;
  const product = await getProductBySlug(p.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Edit {product.name}</h1>
        <p className="text-muted-foreground mt-1">Update product details below.</p>
      </div>
      <ProductForm initialData={product} />
    </div>
  );
}
