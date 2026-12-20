import { Package, MessageSquare, Plus, Activity } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

async function getStats() {
  try {
    const [productsRes, inquiriesRes] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, { cache: "no-store" }),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/inquiries`, { cache: "no-store" })
    ]);

    const products = productsRes.ok ? await productsRes.json() : [];
    const inquiries = inquiriesRes.ok ? await inquiriesRes.json() : [];

    const newInquiries = inquiries.filter((i: any) => i.status === "New").length;

    return {
      totalProducts: products.length,
      totalInquiries: inquiries.length,
      newInquiries,
      recentInquiries: inquiries.slice(0, 5)
    };
  } catch (error) {
    console.error("Failed to fetch stats:", error);
    return {
      totalProducts: 0,
      totalInquiries: 0,
      newInquiries: 0,
      recentInquiries: []
    };
  }
}

export default async function DashboardPage() {
  const stats = await getStats();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <div className="flex items-center gap-2">
          <Button asChild>
            <Link href="/products/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-lg text-primary">
              <Package className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Products</p>
              <h3 className="text-2xl font-bold">{stats.totalProducts}</h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-blue-500/10 p-3 rounded-lg text-blue-500">
              <MessageSquare className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Inquiries</p>
              <h3 className="text-2xl font-bold">{stats.totalInquiries}</h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-orange-500/10 p-3 rounded-lg text-orange-500">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pending Action</p>
              <h3 className="text-2xl font-bold">{stats.newInquiries}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold text-lg">Recent Inquiries</h2>
            <Link href="/inquiries" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-border">
            {stats.recentInquiries.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground">No recent inquiries</div>
            ) : (
              stats.recentInquiries.map((inquiry: any) => (
                <div key={inquiry.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div>
                    <p className="font-medium">{inquiry.name} <span className="text-muted-foreground font-normal text-sm">from {inquiry.company || "Unknown"}</span></p>
                    <p className="text-sm text-muted-foreground">{new Date(inquiry.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {inquiry.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
