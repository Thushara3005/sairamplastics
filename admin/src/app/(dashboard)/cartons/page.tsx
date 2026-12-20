"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CartonBox {
  id: string;
  name: string;
  length?: number;
  width?: number;
  height?: number;
  status: string;
}

export default function CartonsPage() {
  const [cartons, setCartons] = useState<CartonBox[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<{name: string; length: string; width: string; height: string}>({name: "", length: "", width: "", height: ""});
  const [isAdding, setIsAdding] = useState(false);
  const [newData, setNewData] = useState<{name: string; length: string; width: string; height: string}>({name: "", length: "", width: "", height: ""});

  const fetchCartons = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/carton-boxes`);
      if (res.ok) {
        const data = await res.json();
        setCartons(data);
      }
    } catch (error) {
      console.error("Failed to fetch cartons:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartons();
  }, []);

  const handleAdd = async () => {
    if (!newData.name.trim()) return;
    try {
      const payload = {
        name: newData.name.trim(),
        length: newData.length ? parseFloat(newData.length) : null,
        width: newData.width ? parseFloat(newData.width) : null,
        height: newData.height ? parseFloat(newData.height) : null,
        status: "active"
      };
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/carton-boxes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setNewData({name: "", length: "", width: "", height: ""});
        setIsAdding(false);
        fetchCartons();
      }
    } catch (error) {
      console.error("Failed to add carton:", error);
    }
  };

  const handleUpdate = async (id: string) => {
    if (!editData.name.trim()) return;
    try {
      const payload = {
        name: editData.name.trim(),
        length: editData.length ? parseFloat(editData.length) : null,
        width: editData.width ? parseFloat(editData.width) : null,
        height: editData.height ? parseFloat(editData.height) : null,
      };
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/carton-boxes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setEditingId(null);
        fetchCartons();
      }
    } catch (error) {
      console.error("Failed to update carton:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this carton box?")) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/carton-boxes/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchCartons();
      }
    } catch (error) {
      console.error("Failed to delete carton:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Carton Boxes</h1>
          <p className="text-muted-foreground mt-1">Manage standard carton packaging sizes.</p>
        </div>
        <Button onClick={() => setIsAdding(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Carton Box
        </Button>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold">Carton Name</th>
                <th className="px-6 py-4 font-semibold">Dimensions (L × W × H) mm</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isAdding && (
                <tr className="bg-muted/10">
                  <td className="px-6 py-4">
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 text-sm rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g. Master Carton"
                      value={newData.name}
                      onChange={(e) => setNewData({...newData, name: e.target.value})}
                      autoFocus
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <input type="number" placeholder="L" className="w-16 px-2 py-1.5 text-sm rounded-md border border-input bg-background" value={newData.length} onChange={(e) => setNewData({...newData, length: e.target.value})} />
                      <span className="text-muted-foreground">×</span>
                      <input type="number" placeholder="W" className="w-16 px-2 py-1.5 text-sm rounded-md border border-input bg-background" value={newData.width} onChange={(e) => setNewData({...newData, width: e.target.value})} />
                      <span className="text-muted-foreground">×</span>
                      <input type="number" placeholder="H" className="w-16 px-2 py-1.5 text-sm rounded-md border border-input bg-background" value={newData.height} onChange={(e) => setNewData({...newData, height: e.target.value})} />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-600">
                      active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => setIsAdding(false)}>
                        <X className="h-4 w-4" />
                      </Button>
                      <Button size="sm" onClick={handleAdd}>
                        <Check className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              )}
              {loading ? (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-muted-foreground">
                    Loading...
                  </td>
                </tr>
              ) : cartons.length === 0 && !isAdding ? (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-muted-foreground">
                    No carton boxes found. Add one to get started.
                  </td>
                </tr>
              ) : (
                cartons.map((carton) => (
                  <tr key={carton.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      {editingId === carton.id ? (
                        <input
                          type="text"
                          className="w-full px-3 py-1.5 text-sm rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                          value={editData.name}
                          onChange={(e) => setEditData({...editData, name: e.target.value})}
                          autoFocus
                        />
                      ) : (
                        <div className="font-semibold text-foreground">{carton.name}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {editingId === carton.id ? (
                        <div className="flex items-center gap-2">
                          <input type="number" placeholder="L" className="w-16 px-2 py-1.5 text-sm rounded-md border border-input bg-background" value={editData.length} onChange={(e) => setEditData({...editData, length: e.target.value})} />
                          <span className="text-muted-foreground">×</span>
                          <input type="number" placeholder="W" className="w-16 px-2 py-1.5 text-sm rounded-md border border-input bg-background" value={editData.width} onChange={(e) => setEditData({...editData, width: e.target.value})} />
                          <span className="text-muted-foreground">×</span>
                          <input type="number" placeholder="H" className="w-16 px-2 py-1.5 text-sm rounded-md border border-input bg-background" value={editData.height} onChange={(e) => setEditData({...editData, height: e.target.value})} />
                        </div>
                      ) : (
                        <div className="text-muted-foreground font-mono">
                          {carton.length || carton.width || carton.height 
                            ? `${carton.length || '-'} × ${carton.width || '-'} × ${carton.height || '-'}`
                            : '—'}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-600">
                        {carton.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {editingId === carton.id ? (
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingId(null)}>
                            <X className="h-4 w-4" />
                          </Button>
                          <Button size="sm" onClick={() => handleUpdate(carton.id)}>
                            <Check className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => {
                              setEditingId(carton.id);
                              setEditData({
                                name: carton.name,
                                length: carton.length?.toString() || "",
                                width: carton.width?.toString() || "",
                                height: carton.height?.toString() || ""
                              });
                            }}
                          >
                            <span className="sr-only">Edit</span>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                            onClick={() => handleDelete(carton.id)}
                          >
                            <span className="sr-only">Delete</span>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
