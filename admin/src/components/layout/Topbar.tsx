"use client";

import { Bell, UserCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export function Topbar() {
  const { data: session } = useSession();

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30 shadow-sm transition-all">
      <div className="flex items-center gap-4">
        {/* Mobile menu trigger could go here */}
        <Link href="/" className="md:hidden flex items-center gap-2">
          <img src="/logo.png" alt="Sairam Plastics" className="h-10 w-auto object-contain bg-white rounded p-0.5 shadow-sm" />
          <span className="font-bold text-slate-800 tracking-tight text-lg">Sairam Plastics</span>
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Bell className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2 pl-4 border-l border-border">
          {session?.user?.image ? (
            <img src={session.user.image} alt="User" className="h-8 w-8 rounded-full" />
          ) : (
            <UserCircle className="h-8 w-8 text-muted-foreground" />
          )}
          <div className="hidden md:block text-sm">
            <p className="font-medium leading-none">{session?.user?.name || "Admin User"}</p>
            <p className="text-muted-foreground text-xs">{session?.user?.email || "admin@example.com"}</p>
          </div>
          <Button variant="ghost" size="icon" title="Sign out" className="ml-2 text-muted-foreground hover:text-destructive" onClick={() => signOut()}>
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
