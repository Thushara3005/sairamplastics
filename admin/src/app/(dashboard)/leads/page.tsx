"use client";

import { useEffect, useState, useMemo } from "react";
import { Search, Loader2, Filter, X, Download, FileSpreadsheet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "sonner";

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filter visibility states
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  
  // Export Modal states
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [showExportFilters, setShowExportFilters] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortBy, setSortBy] = useState("Newest");
  const [sourceFilter, setSourceFilter] = useState("All");

  const fetchLeads = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/leads`);
      if (res.ok) {
        setLeads(await res.json());
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Filter Logic
  const filteredLeads = useMemo(() => {
    return leads
      .filter(lead => {
        const query = searchQuery.toLowerCase();
        const matchesSearch = !query || 
          lead.name.toLowerCase().includes(query) || 
          lead.phone.toLowerCase().includes(query);
          
        const matchesSource = sourceFilter === "All" || lead.source === sourceFilter;
          
        const leadDate = new Date(lead.createdAt).getTime();
        const fromTime = dateFrom ? new Date(dateFrom).getTime() : 0;
        const toTime = dateTo ? new Date(dateTo).getTime() + 86400000 : Infinity;
        const matchesDate = leadDate >= fromTime && leadDate <= toTime;
        
        return matchesSearch && matchesSource && matchesDate;
      })
      .sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return sortBy === "Newest" ? dateB - dateA : dateA - dateB;
      });
  }, [leads, searchQuery, sourceFilter, dateFrom, dateTo, sortBy]);

  // Export to CSV
  const handleExport = (dataToExport: any[]) => {
    if (dataToExport.length === 0) {
      toast.error("No data to export with current selection.");
      return;
    }

    const headers = ["Date", "Name", "Phone", "Source"];
    const csvContent = [
      headers.join(","),
      ...dataToExport.map(lead => [
        new Date(lead.createdAt).toLocaleString().replace(/,/g, ""),
        `"${lead.name.replace(/"/g, '""')}"`,
        `"${lead.phone.replace(/"/g, '""')}"`,
        `"${(lead.source || "Unknown").replace(/"/g, '""')}"`
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Close modals after successful download
    setIsExportModalOpen(false);
    setShowExportFilters(false);
    toast.success("Download started successfully");
  };

  // Reusable Filter Controls JSX
  const renderFilterControls = (onApply?: () => void) => (
    <>
      <div className="flex flex-col md:flex-row md:flex-wrap gap-4 items-start md:items-center w-full">
        <div className="relative w-full md:flex-1 md:min-w-[200px] md:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="w-full md:w-auto h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
        >
          <option value="All">All Sources</option>
          <option value="Popup">Popup</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full md:w-auto h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
        >
          <option value="Newest">Newest First</option>
          <option value="Oldest">Oldest First</option>
        </select>
      </div>
      
      <div className="flex flex-col md:flex-row md:flex-wrap gap-2 items-start md:items-center text-sm mt-4 md:mt-3 w-full">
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
        {(dateFrom || dateTo || searchQuery || sourceFilter !== "All") && (
          <Button variant="ghost" size="sm" onClick={() => {
            setSearchQuery("");
            setSourceFilter("All");
            setDateFrom("");
            setDateTo("");
            setSortBy("Newest");
          }} className="h-8 w-full md:w-auto px-2 mt-2 md:mt-0 md:ml-auto text-muted-foreground">
            Clear Filters
          </Button>
        )}
        {onApply && (
          <Button className="w-full mt-4 md:hidden" onClick={onApply}>
            Apply Filters
          </Button>
        )}
      </div>
    </>
  );

  return (
    <div className="space-y-6 relative">
      <Toaster position="top-right" richColors />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
          <p className="text-muted-foreground mt-1">Manage popup leads and export data.</p>
        </div>
        <Button onClick={() => { setIsExportModalOpen(true); setShowExportFilters(false); }} className="flex items-center gap-2">
          <Download className="w-4 h-4" /> Export to Excel
        </Button>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        {/* Mobile Filter Button for Main View */}
        <div className="p-4 border-b border-border bg-muted/20 md:hidden flex justify-end">
          <Button variant="outline" size="sm" onClick={() => setIsMobileFilterOpen(true)} className="flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filters
          </Button>
        </div>

        {/* Main View Filter Container */}
        <div className={`
          fixed inset-0 z-40 bg-background/80 backdrop-blur-sm transition-opacity duration-200 md:static md:bg-transparent md:backdrop-blur-none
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
            {renderFilterControls(() => setIsMobileFilterOpen(false))}
          </div>
        </div>
        
        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Phone</th>
                <th className="px-6 py-4 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center">
                     <Loader2 className="h-8 w-8 animate-spin mx-auto text-muted-foreground mb-4" />
                     <p className="text-muted-foreground">Loading leads...</p>
                  </td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center">
                    <p className="text-muted-foreground text-lg mb-1">No leads found</p>
                    <p className="text-muted-foreground text-sm">Try adjusting your filters or search query.</p>
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead: any) => (
                  <tr key={lead.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 font-medium text-foreground">
                      {lead.name}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {lead.phone}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600">
                        {lead.source || "Popup"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- EXPORT MODAL --- */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-[50] bg-black/20 backdrop-blur-[2px] flex items-center justify-center p-4">
          {/* Main Export Action Box - Expands dynamically on desktop */}
          <div className={`bg-card border border-border shadow-xl rounded-xl flex flex-col md:flex-row overflow-hidden relative z-[51] animate-in zoom-in-95 duration-300 transition-all ${showExportFilters ? 'max-w-3xl w-full' : 'max-w-md w-full'}`}>
            
            {/* Left Panel - Always Visible */}
            <div className={`flex flex-col w-full transition-all duration-300 ${showExportFilters ? 'md:w-1/2 md:border-r border-border' : ''}`}>
              <div className="p-6 border-b border-border flex justify-between items-center bg-muted/30">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-bold">Export Leads Data</h2>
                </div>
                {!showExportFilters && (
                  <Button variant="ghost" size="icon" onClick={() => setIsExportModalOpen(false)}>
                    <X className="w-5 h-5" />
                  </Button>
                )}
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-muted-foreground mb-4">Select how you want to download the data to Excel.</p>
                
                <Button 
                  className="w-full justify-start h-14" 
                  variant="outline" 
                  onClick={() => handleExport(leads)}
                >
                  <Download className="w-5 h-5 mr-3 text-muted-foreground" /> 
                  <div className="flex flex-col items-start">
                    <span className="font-semibold text-base">Download All-Time Data</span>
                    <span className="text-xs text-muted-foreground">Export all {leads.length} leads in the database</span>
                  </div>
                </Button>
                
                <Button 
                  className={`w-full justify-start h-14 border transition-colors ${showExportFilters ? 'border-primary bg-primary/5' : ''}`} 
                  variant="outline" 
                  onClick={() => setShowExportFilters(!showExportFilters)}
                >
                  <Filter className={`w-5 h-5 mr-3 ${showExportFilters ? 'text-primary' : 'text-muted-foreground'}`} /> 
                  <div className="flex flex-col items-start">
                    <span className={`font-semibold text-base ${showExportFilters ? 'text-primary' : ''}`}>Download with Filters</span>
                    <span className="text-xs text-muted-foreground">Choose specific dates, sources, and queries</span>
                  </div>
                </Button>

                {/* Mobile-only inline filters expanding below the button inside the modal */}
                <div className={`md:hidden transition-all overflow-hidden ${showExportFilters ? "h-auto opacity-100 pt-4" : "h-0 opacity-0"}`}>
                  <div className="space-y-4 border-t border-border pt-4">
                    <h3 className="font-semibold text-sm">Adjust Filters for Download</h3>
                    {renderFilterControls()}
                    <Button className="w-full mt-4 h-12" onClick={() => handleExport(filteredLeads)}>
                      <Download className="w-4 h-4 mr-2" /> Confirm Download ({filteredLeads.length})
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Panel - Desktop only filters (Slides in from within the modal) */}
            <div className={`hidden md:flex flex-col w-full md:w-1/2 bg-muted/10 transition-opacity duration-300 ${showExportFilters ? 'opacity-100' : 'opacity-0 hidden'}`}>
              <div className="p-6 border-b border-border flex justify-between items-center bg-muted/30">
                <h2 className="font-bold text-lg flex items-center gap-2">
                  <Filter className="w-5 h-5" /> Export Filters
                </h2>
                <Button variant="ghost" size="icon" onClick={() => { setShowExportFilters(false); setIsExportModalOpen(false); }}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="p-6 flex-1 overflow-y-auto space-y-6">
                {renderFilterControls()}
              </div>
              <div className="p-6 border-t border-border bg-muted/10">
                <Button className="w-full h-12" onClick={() => handleExport(filteredLeads)}>
                  <Download className="w-4 h-4 mr-2" />
                  Confirm Download ({filteredLeads.length} Leads)
                </Button>
              </div>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}
