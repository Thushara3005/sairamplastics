"use client";

import { useEffect, useState, useMemo } from "react";
import { Search, Loader2, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "sonner";
import { getSession } from "next-auth/react";

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortBy, setSortBy] = useState("Newest");

  const fetchInquiries = async () => {
  try {
    const session = await getSession();
    const token = (session?.user as any)?.accessToken;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/admin/inquiries`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!res.ok) throw new Error(`Failed to load inquiries: ${res.status}`);

    setInquiries(await res.json());
  } catch (error) {
    console.error("Failed to load inquiries:", error);
    toast.error("Failed to load inquiries");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchInquiries();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
  try {
    const session = await getSession();
    const token = (session?.user as any)?.accessToken;

    if (!token) throw new Error("Authentication token missing");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/admin/inquiries/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      }
    );

    if (!res.ok) throw new Error(`Update failed: ${res.status}`);

    setInquiries(prev =>
      prev.map(inq => inq.id === id ? { ...inq, status: newStatus } : inq)
    );

    toast.success(`Inquiry status updated to ${newStatus}`);
  } catch (error) {
    console.error(error);
    toast.error("Failed to update inquiry status");
    fetchInquiries();
  }
};

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New": return "bg-blue-500/10 text-blue-600";
      case "Contacted": return "bg-yellow-500/10 text-yellow-600";
      case "Quotation Sent": return "bg-purple-500/10 text-purple-600";
      case "Closed": return "bg-green-500/10 text-green-600";
      default: return "bg-muted text-muted-foreground";
    }
  };

  // Filter Logic
  const filteredInquiries = useMemo(() => {
    return inquiries
      .filter(inq => {
        // Search
        const query = searchQuery.toLowerCase();
        const matchesSearch = !query || 
          inq.name.toLowerCase().includes(query) || 
          (inq.company && inq.company.toLowerCase().includes(query)) ||
          (inq.productId && inq.productId.toLowerCase().includes(query));
        
        // Status
        const matchesStatus = statusFilter === "All" || inq.status === statusFilter;
        
        // Type
        const isProductInquiry = !!inq.productId;
        const matchesType = typeFilter === "All" || 
          (typeFilter === "Product" && isProductInquiry) ||
          (typeFilter === "General" && !isProductInquiry);
          
        // Date Range
        const inqDate = new Date(inq.createdAt).getTime();
        const fromTime = dateFrom ? new Date(dateFrom).getTime() : 0;
        const toTime = dateTo ? new Date(dateTo).getTime() + 86400000 : Infinity; // Include end of day
        const matchesDate = inqDate >= fromTime && inqDate <= toTime;
        
        return matchesSearch && matchesStatus && matchesType && matchesDate;
      })
      .sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return sortBy === "Newest" ? dateB - dateA : dateA - dateB;
      });
  }, [inquiries, searchQuery, statusFilter, typeFilter, dateFrom, dateTo, sortBy]);

  return (
    <div className="space-y-6">
      <Toaster position="top-right" richColors />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inquiries</h1>
          <p className="text-muted-foreground mt-1">Manage customer quote requests and inquiries.</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        {/* Mobile Filter Button */}
        <div className="p-4 border-b border-border bg-muted/20 md:hidden flex justify-end">
          <Button variant="outline" size="sm" onClick={() => setIsMobileFilterOpen(true)} className="flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filters
          </Button>
        </div>

        {/* Mobile Slide Modal & Desktop Inline Filters */}
        <div className={`
          fixed inset-0 z-50 bg-background/80 backdrop-blur-sm transition-opacity duration-200 md:static md:bg-transparent md:backdrop-blur-none
          ${isMobileFilterOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto"}
        `}>
          <div className={`
            fixed inset-y-0 right-0 w-full max-w-sm bg-card border-l p-6 shadow-lg transition-transform duration-300 ease-in-out md:static md:w-auto md:max-w-none md:border-none md:p-4 md:border-b md:border-border md:bg-muted/20 md:shadow-none md:translate-x-0
            ${isMobileFilterOpen ? "translate-x-0" : "translate-x-full"}
          `}>
            <div className="flex items-center justify-between md:hidden mb-6">
              <h2 className="font-semibold text-lg">Filters</h2>
              <Button variant="ghost" size="icon" onClick={() => setIsMobileFilterOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="flex flex-col md:flex-row md:flex-wrap gap-4 items-start md:items-center">
              {/* Search */}
              <div className="relative w-full md:flex-1 md:min-w-[200px] md:max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by name, company, product..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
              
              {/* Type Filter */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full md:w-auto h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
              >
                <option value="All">All Types</option>
                <option value="Product">Product Inquiry</option>
                <option value="General">General Inquiry</option>
              </select>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full md:w-auto h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Quotation Sent">Quoted</option>
                <option value="Closed">Closed</option>
              </select>
              
              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full md:w-auto h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
              >
                <option value="Newest">Newest First</option>
                <option value="Oldest">Oldest First</option>
              </select>
            </div>
            
            <div className="flex flex-col md:flex-row md:flex-wrap gap-2 items-start md:items-center text-sm mt-4 md:mt-3">
              <span className="text-muted-foreground font-medium md:mr-1">Date Range:</span>
              <div className="flex items-center gap-2 w-full md:w-auto">
                <input 
                  type="date" 
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="flex-1 md:flex-none h-8 rounded-md border border-input bg-background px-2 shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
                <span className="text-muted-foreground">-</span>
                <input 
                  type="date" 
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="flex-1 md:flex-none h-8 rounded-md border border-input bg-background px-2 shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
              {(dateFrom || dateTo || searchQuery || statusFilter !== "All" || typeFilter !== "All") && (
                <Button variant="ghost" size="sm" onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("All");
                  setTypeFilter("All");
                  setDateFrom("");
                  setDateTo("");
                  setSortBy("Newest");
                  setIsMobileFilterOpen(false); // Close modal on clear
                }} className="h-8 w-full md:w-auto px-2 mt-2 md:mt-0 md:ml-auto text-muted-foreground">
                  Clear Filters
                </Button>
              )}
              
              {/* Mobile apply button */}
              <Button className="w-full mt-4 md:hidden" onClick={() => setIsMobileFilterOpen(false)}>
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Product Info</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                     <Loader2 className="h-8 w-8 animate-spin mx-auto text-muted-foreground mb-4" />
                     <p className="text-muted-foreground">Loading inquiries...</p>
                  </td>
                </tr>
              ) : filteredInquiries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <p className="text-muted-foreground text-lg mb-1">No inquiries found</p>
                    <p className="text-muted-foreground text-sm">Try adjusting your filters or search query.</p>
                  </td>
                </tr>
              ) : (
                filteredInquiries.map((inquiry: any) => (
                  <tr key={inquiry.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                      {new Date(inquiry.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{inquiry.name}</div>
                      <div className="text-xs text-muted-foreground">{inquiry.company}</div>
                      <div className="text-xs text-muted-foreground mt-1">{inquiry.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      {inquiry.productId ? (
                        <>
                          <div className="font-medium">Product ID: {inquiry.productId.substring(0,8)}...</div>
                          <div className="text-xs text-muted-foreground mt-1">Qty: {inquiry.quantity}</div>
                        </>
                      ) : (
                        <span className="text-muted-foreground italic">General Inquiry</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(inquiry.status)}`}>
                        {inquiry.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <select
                        className="text-sm border border-input rounded p-1.5 bg-background shadow-sm hover:border-primary/50 focus:border-primary transition-colors cursor-pointer"
                        value={inquiry.status}
                        onChange={(e) => updateStatus(inquiry.id, e.target.value)}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Quotation Sent">Quoted</option>
                        <option value="Closed">Closed</option>
                      </select>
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
