
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "next-auth/react";
import { Loader2 } from "lucide-react";

export default function NewProductPage() {
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;

    const createDraft = async () => {
      try {
        const session = await getSession();
        const token = (session?.user as any)?.accessToken;

        if (!token) {
          throw new Error("Authentication token not found. Please sign in again.");
        }

        const id = Math.random().toString(36).substring(7);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/products`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              publicName: "Untitled Product",
              slug: `draft-${id}`,
              internalName: "",
            }),
          }
        );

        if (!res.ok) {
          const error = await res.text();
          throw new Error(`Failed to create product: ${res.status} ${error}`);
        }

        const product = await res.json();

        if (isMounted) {
          router.replace(`/products/${product.id}/edit`);
        }
      } catch (err) {
        console.error("Product draft creation failed:", err);

        if (isMounted) {
          alert(
            err instanceof Error
              ? err.message
              : "Failed to initialize product editor."
          );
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
      <p className="text-muted-foreground text-sm">
        Provisioning a new product draft...
      </p>
    </div>
  );
}
