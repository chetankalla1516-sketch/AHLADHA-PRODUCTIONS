"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import {
  LayoutDashboard,
  Calendar,
  Package,
  Image,
  Users,
  FileText,
  CreditCard,
  Settings,
  Shield,
  LogOut,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarAdminProps {
  user: { id: string; email: string; full_name: string; role: string };
  onToggle: () => void;
}

const adminNav = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Bookings", href: "/admin/bookings", icon: Calendar },
  { name: "Packages", href: "/admin/packages", icon: Package },
  { name: "Services", href: "/admin/services", icon: Image },
  { name: "Portfolio", href: "/admin/portfolio", icon: Image },
  { name: "Galleries", href: "/admin/galleries", icon: Image },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Invoices", href: "/admin/invoices", icon: FileText },
  { name: "Quotations", href: "/admin/quotations", icon: FileText },
  { name: "Payments", href: "/admin/payments", icon: CreditCard },
  { name: "Testimonials", href: "/admin/testimonials", icon: Mail },
  { name: "Blog", href: "/admin/blog", icon: FileText },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export function SidebarAdmin({ user, onToggle }: SidebarAdminProps) {
  const pathname = usePathname();
  const { signOut } = useAuth();

  return (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="h-8 w-8 rounded-full bg-brand-primary flex items-center justify-center text-white">
          {user.full_name.charAt(0).toUpperCase()}
        </div>
        <div className="hidden md:block">
          <h3 className="font-bold text-lg">{user.full_name}</h3>
          <p className="text-xs text-gray-500">{user.role}</p>
        </div>
      </div>

      <nav className="space-y-1 px-2">
        {adminNav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brand-primary/10 text-brand-primary"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="hidden md:block">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-2 pt-6 border-t border-gray-200">
        <Button variant="outline" className="w-full text-sm" onClick={() => { onToggle(); signOut(); }}>
          <LogOut className="h-4 w-4 mr-2" /> Sign Out
        </Button>
      </div>
    </div>
  );
}
