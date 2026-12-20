"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, MessageSquare, Settings, Box, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Products", href: "/products", icon: Package },
  { name: "Carton Boxes", href: "/cartons", icon: Box },
  { name: "Inquiries", href: "/inquiries", icon: MessageSquare },
  { name: "Leads", href: "/leads", icon: Users },
  { name: "Admin Access", href: "/admins", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-border bg-card text-card-foreground flex flex-col hidden md:flex">
      <div className="h-20 flex items-center px-6 border-b border-border bg-white">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Sairam Plastics" className="h-12 w-auto object-contain drop-shadow-sm" />
          <span className="font-bold text-lg text-slate-800 tracking-tight leading-tight">Sairam<br/>Plastics</span>
        </Link>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 mb-1 rounded-xl text-base font-medium transition-all duration-200 border-l-[6px]",
                isActive
                  ? "bg-primary/10 border-primary text-primary shadow-sm"
                  : "border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-slate-400")} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border flex justify-between items-center">
        <p className="text-xs text-muted-foreground">Admin Panel v1.0</p>
        <button 
          onClick={() => {
            // Need to import signOut from next-auth/react at the top for this to work natively,
            // but since Sidebar might be a server component, we'll use a standard link or handle it correctly.
            // Better to make Sidebar a Client Component or use a form.
            window.location.href = '/api/auth/signout';
          }}
          className="text-xs text-red-600 hover:text-red-700 font-medium"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
