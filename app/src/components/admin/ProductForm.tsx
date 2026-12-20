"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Product, Size, Colour } from "@/lib/sample-products";
import { toast } from "sonner";

export function ProductForm({ initialData }: { initialData?: Product }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState<Partial<Product>>(
    initialData || {
      slug: "",
      name: "",
      shape: "",
      material: "",
      shortDescription: "",
      description: "",
      applications: [""],
      moq: 1000,
      image: "",
      gallery: [],
      sizes: [{ label: "", capacityMl: 0 }],
      colours: [{ name: "", hex: "#000000" }],
      featured: false,
      category: "Round",
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleArrayChange = (index: number, field: "applications", value: string) => {
    const newArray = [...(formData[field] || [])];
    newArray[index] = value;
    setFormData((prev) => ({ ...prev, [field]: newArray }));
  };

  const addArrayItem = (field: "applications") => {
    setFormData((prev) => ({ ...prev, [field]: [...(prev[field] || []), ""] }));
  };

  const removeArrayItem = (index: number, field: "applications") => {
    setFormData((prev) => ({
      ...prev,
      [field]: (prev[field] || []).filter((_, i) => i !== index),
    }));
  };

  const handleSizeChange = (index: number, key: keyof Size, value: string | number) => {
    const newSizes = [...(formData.sizes || [])];
    newSizes[index] = { ...newSizes[index], [key]: value };
    setFormData((prev) => ({ ...prev, sizes: newSizes }));
  };

  const addSize = () => setFormData((prev) => ({ ...prev, sizes: [...(prev.sizes || []), { label: "", capacityMl: 0 }] }));
  const removeSize = (index: number) => setFormData((prev) => ({ ...prev, sizes: (prev.sizes || []).filter((_, i) => i !== index) }));

  const handleColourChange = (index: number, key: keyof Colour, value: string) => {
    const newColours = [...(formData.colours || [])];
    newColours[index] = { ...newColours[index], [key]: value };
    setFormData((prev) => ({ ...prev, colours: newColours }));
  };

  const addColour = () => setFormData((prev) => ({ ...prev, colours: [...(prev.colours || []), { name: "", hex: "#000000" }] }));
  const removeColour = (index: number) => setFormData((prev) => ({ ...prev, colours: (prev.colours || []).filter((_, i) => i !== index) }));

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const form = new FormData();
    form.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (res.ok) {
        setFormData((prev) => ({ 
          ...prev, 
          image: data.url,
          gallery: [...(prev.gallery || []), data.url]
        }));
        toast.success("Image uploaded successfully");
      } else {
        toast.error(data.error || "Upload failed");
      }
    } catch (error) {
      toast.error("Upload error");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const isEdit = !!initialData;
      const url = isEdit ? `/api/products/${initialData.slug}` : "/api/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success(isEdit ? "Product updated" : "Product created");
        router.push("/admin");
      } else {
        const err = await res.json();
        toast.error(err.error || "Failed to save product");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl bg-card p-6 rounded-lg border shadow-sm">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Name</label>
          <Input name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Slug (URL)</label>
          <Input name="slug" value={formData.slug} onChange={handleChange} required placeholder="e.g. new-bottle" />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Category</label>
          <select 
            name="category" 
            value={formData.category} 
            onChange={handleChange}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="Round">Round</option>
            <option value="Square">Square</option>
            <option value="Narrow Neck">Narrow Neck</option>
            <option value="Wide Mouth">Wide Mouth</option>
            <option value="Handle">Handle</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Shape</label>
          <Input name="shape" value={formData.shape} onChange={handleChange} required />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Material</label>
          <Input name="material" value={formData.material} onChange={handleChange} required />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">MOQ</label>
          <Input type="number" name="moq" value={formData.moq} onChange={handleChange} required />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Short Description</label>
        <Input name="shortDescription" value={formData.shortDescription} onChange={handleChange} required />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Full Description</label>
        <Textarea name="description" value={formData.description} onChange={handleChange} required rows={4} />
      </div>

      <div className="space-y-4">
        <label className="text-sm font-medium">Image Upload</label>
        <div className="flex items-center gap-4">
          <Input type="file" accept="image/*" onChange={handleFileUpload} disabled={uploading} className="w-auto" />
          {uploading && <span className="text-sm text-muted-foreground">Uploading...</span>}
        </div>
        {formData.image && (
          <img src={formData.image} alt="Preview" className="h-32 w-32 rounded-md object-cover border" />
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Sizes</label>
          <Button type="button" variant="outline" size="sm" onClick={addSize}><Plus className="w-4 h-4 mr-1" /> Add Size</Button>
        </div>
        {formData.sizes?.map((size, index) => (
          <div key={index} className="flex gap-4 items-center">
            <Input placeholder="Label (e.g. 500 ML)" value={size.label} onChange={(e) => handleSizeChange(index, "label", e.target.value)} required />
            <Input type="number" placeholder="Capacity (ml)" value={size.capacityMl} onChange={(e) => handleSizeChange(index, "capacityMl", Number(e.target.value))} required />
            <Button type="button" variant="ghost" size="icon" onClick={() => removeSize(index)}><X className="w-4 h-4" /></Button>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Colours</label>
          <Button type="button" variant="outline" size="sm" onClick={addColour}><Plus className="w-4 h-4 mr-1" /> Add Colour</Button>
        </div>
        {formData.colours?.map((colour, index) => (
          <div key={index} className="flex gap-4 items-center">
            <Input placeholder="Name (e.g. White)" value={colour.name} onChange={(e) => handleColourChange(index, "name", e.target.value)} required />
            <Input type="color" value={colour.hex} onChange={(e) => handleColourChange(index, "hex", e.target.value)} className="w-20" required />
            <Button type="button" variant="ghost" size="icon" onClick={() => removeColour(index)}><X className="w-4 h-4" /></Button>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Applications</label>
          <Button type="button" variant="outline" size="sm" onClick={() => addArrayItem("applications")}><Plus className="w-4 h-4 mr-1" /> Add Application</Button>
        </div>
        {formData.applications?.map((app, index) => (
          <div key={index} className="flex gap-4 items-center">
            <Input placeholder="e.g. Liquid Fertilizers" value={app} onChange={(e) => handleArrayChange(index, "applications", e.target.value)} required />
            <Button type="button" variant="ghost" size="icon" onClick={() => removeArrayItem(index, "applications")}><X className="w-4 h-4" /></Button>
          </div>
        ))}
      </div>
      
      <div className="flex items-center gap-2">
        <input type="checkbox" id="featured" name="featured" checked={formData.featured} onChange={handleChange} className="rounded border-gray-300" />
        <label htmlFor="featured" className="text-sm font-medium">Featured Product</label>
      </div>

      <div className="flex justify-end gap-4 pt-6 border-t">
        <Button type="button" variant="ghost" onClick={() => router.push("/admin")}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save Product"}</Button>
      </div>
    </form>
  );
}
