"use client";

import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Calendar, Image, FileText, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const customerNav = [
  { name: "Dashboard", href: "/account", icon: LayoutDashboard },
  { name: "My Bookings", href: "/account/bookings", icon: Calendar },
  { name: "My Galleries", href: "/account/galleries", icon: Image },
  { name: "Invoices", href: "/account/invoices", icon: FileText },
];

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { customer, signOut, isCustomer, loading } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!isCustomer) {
      router.push("/admin/login");
    }
  }, [isCustomer, loading, router]);

  if (loading || !customer) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:translate-x-0
        `}
      >
        <div className="flex items-center gap-2 mb-8 px-4 py-6">
          <div className="h-8 w-8 rounded-full bg-brand-primary flex items-center justify-center text-white">
            {customer.name?.charAt(0).toUpperCase()}
          </div>
          <div className="hidden md:block">
            <h3 className="font-bold text-lg">{customer.name}</h3>
            <p className="text-xs text-gray-500">{customer.email}</p>
          </div>
        </div>

        <nav className="space-y-1 px-2">
          {customerNav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              >
                <Icon className="h-5 w-5" />
                <span className="hidden md:block">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-2 pt-6 border-t border-gray-200">
          <Button variant="outline" className="w-full text-sm" onClick={() => signOut()}>
            <LogOut className="h-4 w-4 mr-2" /> Sign Out
          </Button>
        </div>
      </aside>

      <div className="flex-1 overflow-y-auto bg-gray-50 p-6 md:p-8">
        {children}
      </div>
    </div>
  );
}

