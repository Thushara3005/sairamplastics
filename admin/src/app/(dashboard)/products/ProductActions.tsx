"use client";
import React from "react";
import Link from "next/link";
import { Edit, Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function ProductActions({ id, slug, status }: { id: string, slug: string, status?: string }) {
  const router = useRouter();
  const [showDelete, setShowDelete] = React.useState(false);
  const [showPublish, setShowPublish] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [isPublishing, setIsPublishing] = React.useState(false);

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        router.refresh();
      } else {
        alert("Failed to delete product");
      }
    } catch (e) {
      console.error(e);
      alert("Error deleting product");
    } finally {
      setIsDeleting(false);
      setShowDelete(false);
    }
  };

  const handleView = (e: React.MouseEvent) => {
    e.preventDefault();
    if (status === "active") {
      window.open(`${process.env.NEXT_PUBLIC_STORE_URL}/products/${slug}`, "_blank");
    } else {
      setShowPublish(true);
    }
  };

  const confirmPublish = async () => {
    setIsPublishing(true);
    try {
      const getRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`);
      if (!getRes.ok) throw new Error("Failed to fetch product");
      const product = await getRes.json();
      
      const putRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...product, status: "active" })
      });
      
      if (putRes.ok) {
        router.refresh();
        window.open(`${process.env.NEXT_PUBLIC_STORE_URL}/products/${slug}`, "_blank");
      } else {
        alert("Failed to publish product");
      }
    } catch (err) {
      console.error(err);
      alert("Error publishing product");
    } finally {
      setIsPublishing(false);
      setShowPublish(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" title="View Storefront" onClick={handleView}>
          <span className="sr-only">View</span>
          <Eye className="h-4 w-4" />
        </Button>
        <Button asChild variant="ghost" size="sm" className="h-8 w-8 p-0" title="Edit">
          <Link href={`/products/${id}/edit`}>
            <span className="sr-only">Edit</span>
            <Edit className="h-4 w-4" />
          </Link>
        </Button>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10" title="Delete" onClick={() => setShowDelete(true)}>
          <span className="sr-only">Delete</span>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      {showDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-background border border-border shadow-lg rounded-xl w-full max-w-sm p-6 animate-in zoom-in-95 duration-200">
            <h3 className="text-lg font-semibold text-foreground">Delete Product</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Are you sure you want to permanently delete this product? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 mt-6">
              <Button variant="outline" onClick={() => setShowDelete(false)} disabled={isDeleting}>Cancel</Button>
              <Button variant="destructive" onClick={confirmDelete} disabled={isDeleting}>
                {isDeleting ? "Deleting..." : "Delete Permanently"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {showPublish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-background border border-border shadow-lg rounded-xl w-full max-w-sm p-6 animate-in zoom-in-95 duration-200">
            <h3 className="text-lg font-semibold text-foreground">Publish Required</h3>
            <p className="text-sm text-muted-foreground mt-2">
              This product is currently a draft and won't be visible on the public storefront. 
              Would you like to publish it now to view it?
            </p>
            <div className="flex justify-end gap-3 mt-6">
              <Button variant="outline" onClick={() => setShowPublish(false)} disabled={isPublishing}>Keep as Draft</Button>
              <Button onClick={confirmPublish} className="bg-green-600 hover:bg-green-700 text-white" disabled={isPublishing}>
                {isPublishing ? "Publishing..." : "Publish & View"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
