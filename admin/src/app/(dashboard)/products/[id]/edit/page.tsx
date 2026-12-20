"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Info, Settings2, Search, Ruler, Palette, Image as ImageIcon, Plus, Trash2, Upload, Grid } from "lucide-react";
import { cn } from "@/lib/utils";
import { Select } from "@/components/ui/select";
import { MultiSelect } from "@/components/ui/multi-select";
import { CldImage, CldVideoPlayer } from 'next-cloudinary';
import 'next-cloudinary/dist/cld-video-player.css';

const TABS = [
  { id: "basic", label: "Basic Info", icon: Info },
  { id: "specs", label: "Specifications", icon: Settings2 },
  { id: "seo", label: "SEO & Marketing", icon: Search },
  { id: "sizes", label: "Sizes", icon: Ruler },
  { id: "colours", label: "Colours", icon: Palette },
  { id: "variants", label: "Variants Matrix", icon: Grid },
  { id: "images", label: "Media Gallery", icon: ImageIcon },
];

const PRODUCT_TEMPLATES = [
  { id: "pet-bottle", label: "Standard PET Bottle", data: { category: "Bottles", material: "PET", shape: "Cylindrical", neckType: "28mm PCO" } },
  { id: "hdpe-jerry", label: "HDPE Jerry Can", data: { category: "Jerry Cans", material: "HDPE", shape: "Rectangular", neckType: "Screw Cap" } },
  { id: "cosmetic-jar", label: "Cosmetic Jar", data: { category: "Jars", material: "PP", shape: "Round", neckType: "Wide Mouth" } }
];

export default function AdvancedProductEditor({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("basic");

  const [product, setProduct] = useState<any>({});
  const [sizes, setSizes] = useState<any[]>([]);
  const [colours, setColours] = useState<any[]>([]);
  const [variantsMap, setVariantsMap] = useState<Record<string, any>>({});
  const [images, setImages] = useState<any[]>([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [appsString, setAppsString] = useState("");
  const [cartons, setCartons] = useState<any[]>([]);
  const [activeSizeTab, setActiveSizeTab] = useState<string>("");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setSizes(data.sizes || []);
        setColours(data.colours || []);
        setImages(data.images || []);
        
        const vMap: Record<string, any> = {};
        if (data.variants) {
          data.variants.forEach((v: any) => {
            vMap[`${v.sizeId}_${v.colourId}`] = v;
          });
        }
        setVariantsMap(vMap);
        
        setAppsString(data.applications ? data.applications.join(", ") : "");
        
        return fetch(`${process.env.NEXT_PUBLIC_API_URL}/carton-boxes`);
      })
      .then(res => res.json())
      .then(cartonsData => {
        setCartons(cartonsData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  // Auto-save mechanism
  useEffect(() => {
    if (loading || !product.id || saving) return;

    const timer = setTimeout(() => {
      setIsAutoSaving(true);
      
      const variantsPayload = sizes.flatMap(s => colours.map(c => {
        const key = `${s.id}_${c.id}`;
        const v = variantsMap[key] || { available: true };
        const autoSku = product.sku ? `${product.sku}-${s.capacityValue}${s.capacityUnit}-${c.name.substring(0,3).toUpperCase()}`.replace(/\s+/g, "") : "";
        return {
          ...v,
          id: v.id || `new_${Date.now()}_${Math.random()}`,
          sizeId: s.id,
          colourId: c.id,
          sku: v.sku || autoSku
        };
      }));

      const payload = {
        ...product,
        applications: appsString.split(",").map(a => a.trim()).filter(a => a),
        sizes,
        colours,
        variants: variantsPayload,
        images,
      };

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).then(res => {
        if (res.ok) setLastSaved(new Date());
      }).catch(err => {
        console.error("Auto-save failed:", err);
      }).finally(() => {
        setIsAutoSaving(false);
      });

    }, 3000); // 3 seconds debounce

    return () => clearTimeout(timer);
  }, [product, sizes, colours, variantsMap, appsString, images, loading, saving, id]);

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setProduct({ ...product, [name]: checked });
    } else {
      let updates: any = { [name]: value };
      
      // Auto-slug generation
      if (name === "publicName") {
        const currentSlug = product.slug || "";
        if (currentSlug === "" || currentSlug.startsWith("draft-")) {
          updates.slug = generateSlug(value);
        }
      }
      
      setProduct({ ...product, ...updates });
    }
  };


  const updateVariant = (sizeId: string, colourId: string, field: string, value: any) => {
    const key = `${sizeId}_${colourId}`;
    setVariantsMap(prev => ({
      ...prev,
      [key]: {
        ...(prev[key] || {}),
        [field]: value
      }
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      
      setImages([...images, {
        id: `new_${Date.now()}`,
        storagePath: data.publicId,
        url: data.url,
        format: data.format,
        alt: "",
        isPrimary: images.length === 0,
        displayOrder: images.length,
        sizeId: "",
        variantIds: []
      }]);
    } catch (err) {
      console.error(err);
      alert("Failed to upload image");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      const variantsPayload = sizes.flatMap(s => colours.map(c => {
        const key = `${s.id}_${c.id}`;
        const v = variantsMap[key] || { available: true };
        const autoSku = product.sku ? `${product.sku}-${s.capacityValue}${s.capacityUnit}-${c.name.substring(0,3).toUpperCase()}`.replace(/\s+/g, "") : "";
        return {
          ...v,
          id: v.id || `new_${Date.now()}_${Math.random()}`,
          sizeId: s.id,
          colourId: c.id,
          sku: v.sku || autoSku
        };
      }));

      const payload = {
        ...product,
        applications: appsString.split(",").map(a => a.trim()).filter(a => a),
        sizes,
        colours,
        variants: variantsPayload,
        images,
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to update product");
      
      router.push("/products");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      setSaving(false);
    }
  };

  if (loading) return <div className="p-10 text-center text-muted-foreground">Loading product data...</div>;
  if (!product.id) return <div className="p-10 text-center text-destructive">Product not found.</div>;

  const handleEnterAsTab = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' && target.getAttribute('type') !== 'submit' && target.getAttribute('type') !== 'button') {
        e.preventDefault();
        const form = e.currentTarget;
        const focusable = Array.from(form.querySelectorAll('input:not([type="hidden"]), select, textarea, button'))
          .filter((el: any) => !el.disabled && el.tabIndex !== -1);
        const index = focusable.indexOf(target);
        if (index > -1 && index + 1 < focusable.length) {
          (focusable[index + 1] as HTMLElement).focus();
        }
      }
    }
  };

  return (
    <div onKeyDown={handleEnterAsTab} className="max-w-7xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">Edit: {product.publicName}</h1>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${product.status === "active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
              {product.status === "active" ? "Published" : "Draft"}
            </span>
          </div>
          <p className="text-muted-foreground mt-1">Manage all variants, media, and specifications.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs text-muted-foreground mr-2 flex flex-col items-end">
            {isAutoSaving && <span className="animate-pulse text-primary">Saving...</span>}
            {!isAutoSaving && lastSaved && <span>Saved {lastSaved.toLocaleTimeString()}</span>}
          </div>
          {product.status !== "active" ? (
            <Button variant="default" className="bg-green-600 hover:bg-green-700" onClick={() => setProduct({...product, status: "active"})}>
              Publish Product
            </Button>
          ) : (
            <Button variant="outline" className="text-yellow-600 border-yellow-600 hover:bg-yellow-50" onClick={() => setProduct({...product, status: "draft"})}>
              Unpublish
            </Button>
          )}
          <Button variant="outline" onClick={() => router.push("/products")}>Close</Button>
          <Button onClick={handleSave} disabled={saving || isAutoSaving}>
            {saving ? "Saving Changes..." : "Save & Exit"}
          </Button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-destructive/10 text-destructive rounded-md text-sm font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="md:col-span-3 flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "md:w-full w-auto flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-3 rounded-lg text-sm font-medium transition-colors text-left whitespace-nowrap shrink-0",
                  isActive ? "bg-primary text-primary-foreground shadow" : "hover:bg-muted text-muted-foreground"
                )}
              >
                <tab.icon className="h-5 w-5" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Editor Content Area */}
        <div className="md:col-span-9 bg-card border border-border rounded-xl shadow-sm p-4 md:p-6 min-h-[500px]">
          
          {/* DATALISTS for Smart Dropdowns */}
          <datalist id="categories">
            <option value="Bottles" />
            <option value="Jars" />
            <option value="Jerry Cans" />
            <option value="Vials" />
            <option value="Caps & Closures" />
            <option value="Pumps" />
            <option value="Sprayers" />
            <option value="Preforms" />
          </datalist>
          <datalist id="materials">
            <option value="PET" />
            <option value="HDPE" />
            <option value="LDPE" />
            <option value="PP" />
            <option value="PVC" />
            <option value="PS" />
            <option value="PC" />
            <option value="PCR-PET" />
          </datalist>
          <datalist id="shapes">
            <option value="Cylindrical" />
            <option value="Round" />
            <option value="Rectangular" />
            <option value="Square" />
            <option value="Oval" />
            <option value="Boston Round" />
            <option value="Cosmo Round" />
          </datalist>
          <datalist id="neckTypes">
            <option value="28mm PCO 1810" />
            <option value="28mm PCO 1881" />
            <option value="18mm DIN" />
            <option value="24/410" />
            <option value="28/410" />
            <option value="38mm" />
            <option value="53mm" />
            <option value="89mm" />
          </datalist>
          <datalist id="capTypes">
            <option value="Screw Cap" />
            <option value="Flip Top" />
            <option value="Push-Pull" />
            <option value="Pump Dispenser" />
            <option value="Trigger Sprayer" />
            <option value="CRC (Child Resistant)" />
            <option value="Disc Top" />
          </datalist>

          {/* TAB 1: BASIC INFO */}
          {activeTab === "basic" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Basic Information</h2>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground font-medium">Quick Fill:</span>
                  <Select 
                    value=""
                    onChange={(val) => {
                      const t = PRODUCT_TEMPLATES.find(x => x.id === val);
                      if (t) setProduct({ ...product, ...t.data });
                    }} 
                    placeholder="Select Template..."
                    options={PRODUCT_TEMPLATES.map(t => ({ label: t.label, value: t.id }))}
                    className="w-[200px]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Public Name *</label>
                  <input name="publicName" value={product.publicName || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">URL Slug *</label>
                  <input name="slug" value={product.slug || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Internal Name</label>
                  <input name="internalName" value={product.internalName || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select 
                    value={product.status || "draft"} 
                    onChange={(val) => setProduct({ ...product, status: val })} 
                    options={[
                      { label: "Draft", value: "draft" },
                      { label: "Active", value: "active" }
                    ]}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Short Description</label>
                <textarea name="shortDesc" value={product.shortDesc || ""} onChange={handleChange} rows={3} className="flex w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Long Description (HTML)</label>
                <textarea name="longDesc" value={product.longDesc || ""} onChange={handleChange} rows={6} className="flex w-full rounded-md border border-input px-3 py-2 text-sm font-mono bg-background" />
              </div>
            </div>
          )}

          {/* TAB 2: SPECIFICATIONS */}
          {activeTab === "specs" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h2 className="text-xl font-bold">Product Specifications</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Base SKU</label>
                  <input name="sku" value={product.sku || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <input list="categories" name="category" placeholder="Select or type Category..." value={product.category || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Material</label>
                  <input list="materials" name="material" placeholder="Select or type Material..." value={product.material || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Shape</label>
                  <input list="shapes" name="shape" placeholder="Select or type Shape..." value={product.shape || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Neck Type</label>
                  <input list="neckTypes" name="neckType" placeholder="Select or type Neck Type..." value={product.neckType || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Cap Type</label>
                  <input list="capTypes" name="capType" placeholder="Select or type Cap Type..." value={product.capType || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Minimum Order Qty (MOQ)</label>
                  <input name="moq" type="number" value={product.moq || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Applications</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {appsString.split(",").map(a => a.trim()).filter(Boolean).map(app => (
                      <span key={app} className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-medium">
                        {app}
                        <button type="button" onClick={() => {
                          const newApps = appsString.split(",").map(a => a.trim()).filter(Boolean).filter(a => a !== app);
                          setAppsString(newApps.join(", "));
                        }} className="text-primary hover:text-primary/80">&times;</button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      list="app-suggestions" 
                      placeholder="Type and press Add..." 
                      className="flex h-10 flex-1 rounded-md border border-input px-3 py-2 text-sm bg-background"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const val = (e.target as HTMLInputElement).value.trim();
                          if (val) {
                            const current = appsString.split(",").map(a => a.trim()).filter(Boolean);
                            if (!current.includes(val)) setAppsString([...current, val].join(", "));
                            (e.target as HTMLInputElement).value = "";
                          }
                        }
                      }}
                    />
                    <Button type="button" variant="outline" onClick={(e) => {
                      const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                      const val = input.value.trim();
                      if (val) {
                        const current = appsString.split(",").map(a => a.trim()).filter(Boolean);
                        if (!current.includes(val)) setAppsString([...current, val].join(", "));
                        input.value = "";
                      }
                    }}>Add</Button>
                  </div>
                  <datalist id="app-suggestions">
                    <option value="Pharmaceuticals" />
                    <option value="Cosmetics" />
                    <option value="Food & Beverages" />
                    <option value="Pesticides" />
                    <option value="Fertilizers" />
                    <option value="Chemicals" />
                    <option value="Lubricants" />
                    <option value="Home Care" />
                  </datalist>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SEO */}
          {activeTab === "seo" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h2 className="text-xl font-bold">SEO & Marketing</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 border border-border rounded-lg bg-muted/20">
                  <input type="checkbox" id="featured" name="featured" checked={product.featured || false} onChange={handleChange} className="h-4 w-4" />
                  <label htmlFor="featured" className="text-sm font-medium">Feature this product on the homepage</label>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">SEO Title</label>
                  <input name="seoTitle" value={product.seoTitle || ""} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                  <p className="text-xs text-muted-foreground">Overrides the public name in the browser tab.</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">SEO Description</label>
                  <textarea name="seoDesc" value={product.seoDesc || ""} onChange={handleChange} rows={4} className="flex w-full rounded-md border border-input px-3 py-2 text-sm bg-background" />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SIZES */}
          {activeTab === "sizes" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Size Configurations</h2>
                <Select
                  className="w-[150px]"
                  value=""
                  placeholder="+ Add Size"
                  options={[
                    { label: "50 ml", value: "50 ml" },
                    { label: "100 ml", value: "100 ml" },
                    { label: "250 ml", value: "250 ml" },
                    { label: "500 ml", value: "500 ml" },
                    { label: "750 ml", value: "750 ml" },
                    { label: "1 Liter (1000ml)", value: "1 L" },
                    { label: "Custom Size...", value: "custom" }
                  ]}
                  onChange={(val) => {
                    if (!val) return;
                    let newId = `new_${Date.now()}`;
                    if (val === "custom") {
                      setSizes([...sizes, { id: newId, capacityValue: 1, capacityUnit: "L", displayName: "1 Litre" }]);
                    } else {
                      const parts = val.split(" ");
                      const capacity = parseFloat(parts[0]);
                      const unit = parts[1];
                      const name = ["50 ml", "100 ml", "250 ml", "500 ml", "750 ml", "1 Liter (1000ml)", "Custom Size..."].find(n => n.includes(parts[0])) || val;
                      setSizes([...sizes, { id: newId, capacityValue: capacity, capacityUnit: unit, displayName: name }]);
                    }
                    setActiveSizeTab(newId);
                  }}
                />
              </div>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-48 shrink-0 flex flex-col gap-2">
                  {sizes.length === 0 ? (
                    <p className="text-muted-foreground italic text-sm p-4">No sizes configured.</p>
                  ) : (
                    sizes.map((s, idx) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveSizeTab(s.id)}
                        className={cn(
                          "px-4 py-3 text-sm text-left font-medium rounded-lg transition-colors border",
                          (activeSizeTab === s.id || (!activeSizeTab && idx === 0))
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-muted/30 text-muted-foreground border-transparent hover:bg-muted"
                        )}
                      >
                        {s.displayName || `Size ${idx + 1}`}
                      </button>
                    ))
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  {sizes.map((s, idx) => {
                    const isVisible = activeSizeTab ? activeSizeTab === s.id : idx === 0;
                    if (!isVisible) return null;
                    return (
                      <div key={s.id} className="p-6 border border-border rounded-xl bg-card space-y-8 relative shadow-sm">
                        <button onClick={() => {
                          const newSizes = sizes.filter(x => x.id !== s.id);
                          setSizes(newSizes);
                          if (newSizes.length > 0) setActiveSizeTab(newSizes[0].id);
                        }} className="absolute top-4 right-4 text-muted-foreground hover:text-destructive p-2">
                          <Trash2 className="h-4 w-4" />
                        </button>
                        
                        <div>
                          <h3 className="text-lg font-semibold mb-4 border-b pb-2">General</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-xs font-medium text-muted-foreground">Display Name</label>
                              <input value={s.displayName} onChange={e => { const newSizes = [...sizes]; newSizes[idx].displayName = e.target.value; setSizes(newSizes); }} className="flex h-9 w-full rounded border border-input px-3 text-sm bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs font-medium text-muted-foreground">Capacity</label>
                              <div className="flex gap-2">
                                <input type="number" step="0.01" value={s.capacityValue} onChange={e => { const newSizes = [...sizes]; newSizes[idx].capacityValue = parseFloat(e.target.value) || 0; setSizes(newSizes); }} className="flex h-9 w-2/3 rounded border border-input px-3 text-sm bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
                                <Select 
                                  value={s.capacityUnit || "ml"} 
                                  onChange={val => { const newSizes = [...sizes]; newSizes[idx].capacityUnit = val; setSizes(newSizes); }} 
                                  options={[
                                    { label: "ml", value: "ml" },
                                    { label: "L", value: "L" },
                                    { label: "g", value: "g" },
                                    { label: "kg", value: "kg" }
                                  ]}
                                  className="w-[80px]"
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold mb-4 border-b pb-2">Dimensions & Weight</h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="space-y-2">
                              <label className="text-xs font-medium text-muted-foreground">Height (mm)</label>
                              <input type="number" value={s.height || ""} onChange={e => { const newSizes = [...sizes]; newSizes[idx].height = parseFloat(e.target.value); setSizes(newSizes); }} className="flex h-9 w-full rounded border border-input px-3 text-sm bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs font-medium text-muted-foreground">Diameter / Width (mm)</label>
                              <input type="number" value={s.width || ""} onChange={e => { const newSizes = [...sizes]; newSizes[idx].width = parseFloat(e.target.value); setSizes(newSizes); }} className="flex h-9 w-full rounded border border-input px-3 text-sm bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs font-medium text-muted-foreground">Neck Size (mm)</label>
                              <input type="number" value={s.neckSize || ""} onChange={e => { const newSizes = [...sizes]; newSizes[idx].neckSize = parseFloat(e.target.value); setSizes(newSizes); }} className="flex h-9 w-full rounded border border-input px-3 text-sm bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs font-medium text-muted-foreground">Empty Weight (g)</label>
                              <input type="number" step="0.1" value={s.weight || ""} onChange={e => { const newSizes = [...sizes]; newSizes[idx].weight = parseFloat(e.target.value); setSizes(newSizes); }} className="flex h-9 w-full rounded border border-input px-3 text-sm bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-lg font-semibold mb-4 border-b pb-2">Label Fitting</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-xs font-medium text-muted-foreground">Label Width (Wrap) (mm)</label>
                              <input type="number" value={s.labelWidth || ""} onChange={e => { const newSizes = [...sizes]; newSizes[idx].labelWidth = parseFloat(e.target.value); setSizes(newSizes); }} className="flex h-9 w-full rounded border border-input px-3 text-sm bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs font-medium text-muted-foreground">Label Height (mm)</label>
                              <input type="number" value={s.labelHeight || ""} onChange={e => { const newSizes = [...sizes]; newSizes[idx].labelHeight = parseFloat(e.target.value); setSizes(newSizes); }} className="flex h-9 w-full rounded border border-input px-3 text-sm bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold mb-4 border-b pb-2">Carton Packing</h3>
                          {cartons.length === 0 ? (
                            <p className="text-xs text-muted-foreground italic">No carton box templates found. Add them in the Carton Boxes page.</p>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                              {cartons.map(carton => {
                                const currentPacking = s.cartonPacking || {};
                                return (
                                  <div key={carton.id} className="bg-muted/30 p-3 rounded-lg border border-border flex flex-col gap-2">
                                    <label className="text-xs font-medium text-foreground">{carton.name}</label>
                                    <div className="flex items-center gap-2">
                                      <input
                                        type="number"
                                        placeholder="0"
                                        value={currentPacking[carton.id] || ""}
                                        onChange={e => {
                                          const newSizes = [...sizes];
                                          const val = parseInt(e.target.value);
                                          newSizes[idx].cartonPacking = { ...currentPacking };
                                          if (!isNaN(val)) {
                                            newSizes[idx].cartonPacking[carton.id] = val;
                                          } else {
                                            delete newSizes[idx].cartonPacking[carton.id];
                                          }
                                          setSizes(newSizes);
                                        }}
                                        className="flex h-8 w-20 rounded border border-input px-2 text-sm bg-background"
                                      />
                                      <span className="text-xs text-muted-foreground">bottles</span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                        
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: COLOURS */}
          {activeTab === "colours" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Colour Variations</h2>
                <Button variant="secondary" size="sm" onClick={() => setColours([...colours, { id: `new_${Date.now()}`, name: "White", hex: "#ffffff" }])}>
                  <Plus className="h-4 w-4 mr-2" /> Add Colour
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {colours.length === 0 ? (
                  <p className="text-muted-foreground italic text-sm col-span-full">No colours configured.</p>
                ) : colours.map((c, idx) => (
                  <div key={c.id} className="p-4 border border-border rounded-lg flex items-center gap-4">
                    <input type="color" value={c.hex} onChange={e => { const newColours = [...colours]; newColours[idx].hex = e.target.value; setColours(newColours); }} className="h-10 w-10 p-0 border-0 rounded cursor-pointer" />
                    <div className="flex-1">
                      <input value={c.name} onChange={e => { const newColours = [...colours]; newColours[idx].name = e.target.value; setColours(newColours); }} className="flex h-8 w-full rounded border border-input px-2 text-xs bg-background" placeholder="Colour Name" />
                    </div>
                    <button onClick={() => setColours(colours.filter(x => x.id !== c.id))} className="text-muted-foreground hover:text-destructive shrink-0">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: VARIANTS MATRIX */}
          {activeTab === "variants" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Variants Matrix</h2>
                <p className="text-sm text-muted-foreground">Combinations are auto-generated based on Sizes and Colours.</p>
              </div>
              
              <div className="overflow-x-auto border border-border rounded-xl">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground border-b border-border">
                    <tr>
                      <th className="px-4 py-3 font-medium">Variant</th>
                      <th className="px-4 py-3 font-medium">SKU Override</th>
                      <th className="px-4 py-3 font-medium">MOQ Override</th>
                      <th className="px-4 py-3 font-medium">Available</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {sizes.length === 0 || colours.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground italic">
                          Please add at least one Size and one Colour to generate variants.
                        </td>
                      </tr>
                    ) : (
                      sizes.map(s => 
                        colours.map(c => {
                          const vKey = `${s.id}_${c.id}`;
                          const v = variantsMap[vKey] || { sku: "", available: true, moqOverride: "" };
                          return (
                            <tr key={vKey} className="hover:bg-muted/30">
                              <td className="px-4 py-3 font-medium flex items-center gap-2">
                                <div className="h-3 w-3 rounded-full border shadow-sm" style={{ backgroundColor: c.hex }} />
                                {s.displayName} - {c.name}
                              </td>
                              <td className="px-4 py-3">
                                <input 
                                  value={v.sku || ""} 
                                  onChange={e => updateVariant(s.id, c.id, "sku", e.target.value)}
                                  placeholder={product.sku ? `${product.sku}-${s.capacityValue}${s.capacityUnit}-${c.name.substring(0,3).toUpperCase()}`.replace(/\s+/g, "") : "Auto"} 
                                  className="flex h-8 w-32 rounded border border-input px-2 text-xs bg-background" 
                                />
                              </td>
                              <td className="px-4 py-3">
                                <input 
                                  type="number"
                                  value={v.moqOverride || ""} 
                                  onChange={e => updateVariant(s.id, c.id, "moqOverride", e.target.value)}
                                  placeholder="Inherit" 
                                  className="flex h-8 w-24 rounded border border-input px-2 text-xs bg-background" 
                                />
                              </td>
                              <td className="px-4 py-3">
                                <input 
                                  type="checkbox" 
                                  checked={v.available !== false} 
                                  onChange={e => updateVariant(s.id, c.id, "available", e.target.checked)}
                                  className="h-4 w-4"
                                />
                              </td>
                            </tr>
                          );
                        })
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 7: IMAGES */}
          {activeTab === "images" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Media Gallery</h2>
                <div>
                  <input type="file" id="imageUpload" accept="image/*,video/*" className="hidden" onChange={handleImageUpload} disabled={uploadingImage} />
                  <label htmlFor="imageUpload" className={cn("inline-flex h-9 items-center justify-center rounded-md px-3 text-xs font-medium cursor-pointer transition-colors shadow-sm", uploadingImage ? "bg-muted text-muted-foreground cursor-not-allowed" : "bg-primary text-primary-foreground hover:bg-primary/90")}>
                    {uploadingImage ? "Uploading..." : <><Upload className="h-4 w-4 mr-2" /> Upload Media</>}
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {images.length === 0 ? (
                  <p className="text-muted-foreground italic text-sm col-span-full">No images uploaded.</p>
                ) : images.map((img, idx) => (
                  <div key={img.id} className="group relative border border-border rounded-lg bg-muted flex flex-col">
                    <div className="aspect-square relative flex items-center justify-center bg-black/5 overflow-hidden rounded-t-lg">
                      {['mp4', 'webm', 'mov', 'avi'].includes(img.format) ? (
                        <CldVideoPlayer src={img.storagePath} width={400} height={400} className="w-full h-full object-contain" />
                      ) : (
                        <CldImage src={img.storagePath} width={400} height={400} alt={img.alt || "Product image"} className="object-contain w-full h-full" />
                      )}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                        {!img.isPrimary && (
                          <button 
                            onClick={() => {
                              const newImgs = images.map(x => ({ ...x, isPrimary: x.id === img.id }));
                              setImages(newImgs);
                            }}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs px-3 py-1.5 rounded font-medium shadow-sm transition-colors"
                          >
                            Set as Primary
                          </button>
                        )}
                        <button onClick={() => setImages(images.filter(x => x.id !== img.id))} className="h-8 w-8 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center shadow hover:bg-destructive/90 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {img.isPrimary && (
                        <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] uppercase font-bold px-2 py-0.5 rounded shadow z-10 pointer-events-none">Primary</div>
                      )}
                    </div>
                    
                    {/* Image Variant Mapping */}
                    <div className="p-2 border-t border-border bg-card">
                      <label className="text-[10px] font-semibold text-muted-foreground uppercase mb-1 block">Assign to Variant</label>
                      <MultiSelect 
                        values={img.variantIds || []} 
                        onChange={vals => { const newImgs = [...images]; newImgs[idx].variantIds = vals; setImages(newImgs); }}
                        placeholder="(All Variants)"
                        options={sizes.flatMap(s => 
                          colours.map(c => {
                            const vKey = `${s.id}_${c.id}`;
                            const v = variantsMap[vKey];
                            const actualVariantId = v?.id || vKey;
                            return { label: `${s.displayName} - ${c.name}`, value: actualVariantId };
                          })
                        )}
                        className="w-full text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
