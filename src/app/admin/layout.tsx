"use client";

import { useAuth } from "@/contexts/auth-context";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import { SidebarAdmin } from "@/components/layout/sidebar-admin";
import { HeaderAdmin } from "@/components/layout/header-admin";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { user, signOut, isAdmin, loading } = useAuth();

  const pathname = usePathname();
  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  // Handle authentication and redirects
  useEffect(() => {
    if (loading || isLoginPage) return;

    if (!user || !isAdmin) {
      router.replace("/admin/login");
    }
  }, [user, isAdmin, loading, isLoginPage, router]);

  // Login page must render without authentication
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Show a visible state instead of a blank screen
  if (loading || !user || !isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-sm text-gray-500">
          {loading ? "Loading..." : "Checking access..."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64
          bg-white border-r border-gray-200
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:translate-x-0
        `}
      >
        <SidebarAdmin user={user} onToggle={() => setSidebarOpen(false)} />
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden relative md:ml-0">
        <HeaderAdmin
          user={user}
          onMenuToggle={() => setSidebarOpen((prev) => !prev)}
          onSignOut={signOut}
        />

        <main className="flex-1 overflow-y-auto bg-gray-50 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

