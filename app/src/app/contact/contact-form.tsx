"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    product: "hdpe-bottle",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setLoading(false);
    setSuccess(true);
    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      product: "hdpe-bottle",
      message: "",
    });
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center border-2 border-primary/30 bg-primary/5 p-12 text-center">
        <CheckCircle2 className="h-16 w-16 text-primary animate-bounce" />
        <h3 className="mt-6 font-display text-2xl font-bold text-foreground">Message Sent Successfully</h3>
        <p className="mt-3 max-w-sm text-sm text-muted-foreground leading-relaxed">
          Thank you for reaching out. Our technical sales team will review your requirements and contact you within 2 business hours.
        </p>
        <Button 
          onClick={() => setSuccess(false)} 
          variant="outline" 
          className="mt-8 border-primary/20 hover:bg-primary/10"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative overflow-hidden rounded-[2rem] border border-border/50 bg-surface/90 p-6 sm:p-10 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_16px_60px_-15px_rgba(0,0,0,0.1)] flex flex-col gap-5">
      <div className="pointer-events-none absolute -inset-px rounded-[2rem] border border-white/20 dark:border-white/10" />
      <div>
        <h2 className="font-display text-lg font-bold text-foreground/90 border-b border-border pb-3">Direct Sales Inquiry</h2>
        <p className="mt-1 text-xs text-muted-foreground">Submit your packaging specs for instant quotation.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5 group">
          <label htmlFor="name" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/70 transition-colors group-focus-within:text-primary">Full Name *</label>
          <input
            id="name"
            type="text"
            required
            placeholder="Enter your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5 group">
          <label htmlFor="company" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/70 transition-colors group-focus-within:text-primary">Company Name *</label>
          <input
            id="company"
            type="text"
            required
            placeholder="Enter company name"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5 group">
          <label htmlFor="email" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/70 transition-colors group-focus-within:text-primary">Email Address *</label>
          <input
            id="email"
            type="email"
            required
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5 group">
          <label htmlFor="phone" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/70 transition-colors group-focus-within:text-primary">Phone Number *</label>
          <input
            id="phone"
            type="tel"
            required
            placeholder="Enter phone number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5 group">
        <label htmlFor="product" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/70 transition-colors group-focus-within:text-primary">Product Category *</label>
        <div className="relative">
          <select
            id="product"
            value={form.product}
            onChange={(e) => setForm({ ...form, product: e.target.value })}
            className="h-14 w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 px-4 text-sm font-medium text-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border cursor-pointer appearance-none shadow-sm"
          >
            <option value="hdpe-bottle">HDPE Agrochemical Bottles (50ml - 1L)</option>
            <option value="hdpe-jar">HDPE Jars & Containers</option>
            <option value="custom">Custom Mould Development</option>
            <option value="other">Other Packaging Inquiry</option>
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">▼</div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 group">
        <label htmlFor="message" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/70 transition-colors group-focus-within:text-primary">Specifications & Message *</label>
        <textarea
          id="message"
          required
          rows={4}
          placeholder="Enter your message / specifications"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-xl border-2 border-border/50 bg-surface-muted/50 p-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:bg-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 hover:border-border shadow-sm resize-y"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="h-12 w-full sm:w-auto sm:px-12 text-base rounded-xl transition-all duration-200 shadow-lg shadow-primary/20 hover:shadow-primary/30 mt-2 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}
