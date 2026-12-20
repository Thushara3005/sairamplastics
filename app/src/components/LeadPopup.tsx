"use client";

import { useState, useEffect } from "react";
import { X, Send, Loader2 } from "lucide-react";

export function LeadPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(true); // default true to prevent hydration mismatch flashes
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Clean up old localStorage dismissal key to ensure it appears for users who closed it during testing
    localStorage.removeItem("sairam_lead_dismissed");

    // Check if the user has already submitted the popup
    const hasCaptured = localStorage.getItem("sairam_lead_captured");
    const hasDismissedInSession = sessionStorage.getItem("sairam_lead_dismissed");
    
    if (!hasCaptured && !hasDismissedInSession) {
      setIsDismissed(false);
      // Wait 6 seconds (within 10 sec) before showing
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    setIsDismissed(true);
    // Only dismiss for the current session (tab), so it will show again on next visit
    sessionStorage.setItem("sairam_lead_dismissed", "true");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });

      if (!res.ok) throw new Error("Failed to submit");
      
      setSuccess(true);
      localStorage.setItem("sairam_lead_captured", "true");
      
      // Close automatically after success
      setTimeout(() => {
        setIsOpen(false);
      }, 3000);
      
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (isDismissed || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-sm border border-gray-300 shadow-lg overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={handleDismiss}
          className="absolute right-4 top-4 z-10 p-1.5 bg-white hover:bg-gray-100 border border-gray-200 text-gray-500 transition-colors rounded-sm"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Branding Sidebar Section */}
        <div className="w-full md:w-5/12 bg-[#09603d] text-white relative min-h-[180px] md:min-h-full flex flex-col justify-center p-8">
          <div className="space-y-3 z-10">
            <span className="text-[10px] uppercase tracking-widest text-emerald-300 font-bold">Sairam Plastics</span>
            <h3 className="text-xl font-bold leading-tight">
              Get Daily Manufacturing Updates
            </h3>
            <p className="text-xs text-emerald-100/90 font-medium">
              Join other businesses receiving direct inventory & product catalog updates.
            </p>
          </div>
          {/* Flat blueprint style pattern */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        </div>

        {/* Form Section */}
        <div className="w-full md:w-7/12 p-8 bg-white flex flex-col justify-center">
          {success ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-6">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-sm border border-emerald-200 flex items-center justify-center mb-1">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900">Subscription Active</h4>
              <p className="text-xs text-gray-500">Your contact info has been successfully saved.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h4 className="text-lg font-bold text-gray-900">Request Updates</h4>
                <p className="text-xs text-gray-500 mt-1">Submit your details below to subscribe to our daily updates pipeline.</p>
              </div>

              {error && (
                <div className="p-2.5 text-xs text-red-700 bg-red-50 border border-red-200 rounded-sm">
                  {error}
                </div>
              )}

              <div className="space-y-3.5">
                <div className="space-y-1">
                  <label htmlFor="lead-name" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">Full Name</label>
                  <input
                    id="lead-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-sm focus:border-emerald-600 outline-none transition-all text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="lead-phone" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">Phone Number</label>
                  <input
                    id="lead-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-sm focus:border-emerald-600 outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-[#09603d] hover:bg-[#074b30] text-white font-semibold py-2.5 px-4 rounded-sm transition-all disabled:opacity-75 disabled:cursor-not-allowed text-sm"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {loading ? "Submitting..." : "Subscribe"}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
