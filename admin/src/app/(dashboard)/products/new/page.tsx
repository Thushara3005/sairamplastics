"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function NewProductPage() {
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;

    const createDraft = async () => {
      try {
        const id = Math.random().toString(36).substring(7);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            publicName: "Untitled Product",
            slug: `draft-${id}`,
            internalName: "",
          }),
        });

        if (!res.ok) throw new Error("Failed to create product");
        const product = await res.json();
        
        if (isMounted) {
          router.replace(`/products/${product.id}/edit`);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          alert("Failed to initialize product editor. Please make sure the backend is running.");
          router.push("/products");
        }
      }
    };

    createDraft();

    return () => {
      isMounted = false;
    };
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="text-lg font-medium">Initializing Advanced Editor...</p>
      <p className="text-muted-foreground text-sm">Provisioning a new product draft...</p>
    </div>
  );
}
