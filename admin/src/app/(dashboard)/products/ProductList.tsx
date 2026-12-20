"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Image as ImageIcon, CheckSquare, Square, Trash2, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductActions } from "./ProductActions";
import { useLongPress } from "@/lib/useLongPress";
import { DeleteConfirmModal } from "@/components/ui/DeleteConfirmModal";
import { useRouter } from "next/navigation";

export function ProductList({ initialProducts }: { initialProducts: any[] }) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectionMode, setSelectionMode] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  useEffect(() => {
    setProducts(initialProducts);
  }, [initialProducts]);

  useEffect(() => {
    if (selectedIds.length === 0) {
      setSelectionMode(false);
    }
  }, [selectedIds]);

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        // Search
        const query = searchQuery.toLowerCase();
        const matchesSearch = !query || 
          p.publicName.toLowerCase().includes(query) || 
          (p.sku && p.sku.toLowerCase().includes(query));
        
        // Status
        const matchesStatus = statusFilter === "All" || p.status === statusFilter.toLowerCase();
        
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === "Name A-Z") {
          return a.publicName.localeCompare(b.publicName);
        }
        
        // Fallback to dates if available, otherwise just keep order
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        
        return sortBy === "Newest" ? dateB - dateA : dateA - dateB;
      });
  }, [products, searchQuery, statusFilter, sortBy]);

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredProducts.length && filteredProducts.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredProducts.map(p => p.id));
      setSelectionMode(true);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleBulkDelete = async () => {
    setIsDeleting(true);
    try {
      await Promise.all(
        selectedIds.map(id =>
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, { method: "DELETE" })
        )
      );
      
      setProducts(prev => prev.filter(p => !selectedIds.includes(p.id)));
      setSelectedIds([]);
      setSelectionMode(false);
      setIsDeleteModalOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to delete products", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const RowItem = ({ product }: { product: any }) => {
    const isSelected = selectedIds.includes(product.id);
    
    const onLongPress = () => {
      setSelectionMode(true);
      if (!isSelected) {
        toggleSelect(product.id);
      }
    };

    const onClick = () => {
      if (selectionMode) {
        toggleSelect(product.id);
      }
    };

    const longPressProps = useLongPress(onLongPress, onClick);

    return (
      <tr 
        {...longPressProps}
        className={`transition-colors cursor-pointer sm:cursor-default ${isSelected ? 'bg-primary/5' : 'hover:bg-muted/30'}`}
        onClick={() => {
          if (selectionMode) {
             toggleSelect(product.id);
          }
        }}
      >
        <td className="px-4 sm:px-6 py-4 w-12" onClick={(e) => { e.stopPropagation(); toggleSelect(product.id); setSelectionMode(true); }}>
          <div className="flex items-center justify-center">
            <input 
              type="checkbox" 
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer transition-transform" 
              checked={isSelected}
              onChange={() => {}} 
            />
          </div>
        </td>
        <td className="px-4 sm:px-6 py-4 pointer-events-none sm:pointer-events-auto">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="h-10 w-10 shrink-0 bg-muted rounded flex items-center justify-center overflow-hidden">
              {product.images && product.images.length > 0 ? (
                <img src={product.images[0].url} alt="" className="h-full w-full object-cover" />
              ) : (
                <ImageIcon className="h-5 w-5 text-muted-foreground" />
              )}
            </div>
            <div>
              <div className="font-semibold text-foreground text-sm sm:text-base">{product.publicName}</div>
              <div className="text-xs text-muted-foreground hidden sm:block">Slug: {product.slug}</div>
            </div>
          </div>
        </td>
        <td className="px-6 py-4 font-mono text-xs hidden md:table-cell">{product.sku || "—"}</td>
        <td className="px-4 sm:px-6 py-4">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${product.status === "active" ? "bg-green-500/10 text-green-600" : "bg-yellow-500/10 text-yellow-600"}`}>
            {product.status}
          </span>
        </td>
        <td className="px-6 py-4 text-muted-foreground hidden lg:table-cell text-sm">
          {product.sizes?.length || 0} sizes, {product.colours?.length || 0} colors
        </td>
        <td className="px-4 sm:px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-end gap-2">
             <ProductActions id={product.id} slug={product.slug} status={product.status} />
          </div>
        </td>
      </tr>
    );
  };

  return (
    <>
      {/* Contextual Action Bar for Bulk Selection */}
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${selectedIds.length > 0 ? 'h-16 opacity-100 mb-4' : 'h-0 opacity-0 mb-0'}`}>
        <div className="bg-primary text-primary-foreground rounded-lg px-4 sm:px-6 h-full flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => { setSelectedIds([]); setSelectionMode(false); }} className="text-primary-foreground hover:bg-primary-foreground/20 rounded-full h-8 w-8">
               <X className="h-4 w-4" />
            </Button>
            <span className="font-medium text-sm sm:text-base">{selectedIds.length} item{selectedIds.length > 1 ? 's' : ''} selected</span>
          </div>
          <Button variant="destructive" size="sm" onClick={() => setIsDeleteModalOpen(true)} className="bg-red-500 hover:bg-red-600 text-white shadow-sm transition-transform active:scale-95">
            <Trash2 className="h-4 w-4 mr-1.5 sm:mr-2" />
            <span className="hidden sm:inline">Delete Selected</span>
            <span className="sm:hidden">Delete</span>
          </Button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mb-6">
        <div className="p-4 bg-muted/20 flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>
          
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Draft">Draft</option>
          </select>
          
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
          >
            <option value="Newest">Newest First</option>
            <option value="Oldest">Oldest First</option>
            <option value="Name A-Z">Name A-Z</option>
          </select>

          {(searchQuery || statusFilter !== "All" || sortBy !== "Newest") && (
            <Button variant="ghost" size="sm" onClick={() => {
              setSearchQuery("");
              setStatusFilter("All");
              setSortBy("Newest");
            }} className="h-8 px-2 ml-auto text-muted-foreground">
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      <div className="flex sm:hidden justify-end mb-4">
         <Button variant={selectionMode ? "secondary" : "outline"} size="sm" onClick={() => setSelectionMode(!selectionMode)} className="transition-colors">
            {selectionMode ? <CheckSquare className="h-4 w-4 mr-2" /> : <Square className="h-4 w-4 mr-2" />}
            {selectionMode ? "Done" : "Select Items"}
         </Button>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left select-none sm:select-auto">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
              <tr>
                <th className="px-4 sm:px-6 py-4 w-12">
                  <div className="flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer transition-transform"
                      checked={filteredProducts.length > 0 && selectedIds.length === filteredProducts.length}
                      onChange={toggleSelectAll}
                    />
                  </div>
                </th>
                <th className="px-4 sm:px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold hidden md:table-cell">SKU / Code</th>
                <th className="px-4 sm:px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold hidden lg:table-cell">Variants</th>
                <th className="px-4 sm:px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center text-muted-foreground">
                      <ImageIcon className="h-12 w-12 mb-4 opacity-20" />
                      <p className="text-lg font-medium mb-1">No products found</p>
                      <p className="text-sm">Try adjusting your filters or search query.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product: any) => (
                  <RowItem key={product.id} product={product} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DeleteConfirmModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleBulkDelete}
        isDeleting={isDeleting}
        title={`Delete ${selectedIds.length} Product${selectedIds.length > 1 ? 's' : ''}?`}
      />
    </>
  );
}
