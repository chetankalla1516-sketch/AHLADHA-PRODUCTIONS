"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { Database } from "@/types";

type User = Database["public"]["Tables"]["admin_users"]["Row"];
type Customer = Database["public"]["Tables"]["customers"]["Row"];

interface AuthContextType {
  user: User | null;
  customer: Customer | null;
  isAdmin: boolean;
  isCustomer: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  // Created once, so it stays the same object across renders
  const [supabase] = useState(() => createBrowserSupabaseClient());

  const fetchUser = useCallback(async () => {
    try {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (!authUser) {
        setUser(null);
        setCustomer(null);
        return;
      }

      const [adminResult, customerResult] = await Promise.all([
        supabase.from("admin_users").select("*").eq("id", authUser.id).maybeSingle(),
        supabase.from("customers").select("*").eq("user_id", authUser.id).maybeSingle(),
      ]);

      if (adminResult.error) {
        console.error("admin_users fetch error:", adminResult.error);
      }
      if (customerResult.error) {
        console.error("customers fetch error:", customerResult.error);
      }

      setUser(adminResult.data ?? null);
      setCustomer(customerResult.data ?? null);
    } catch (err) {
      console.error("fetchUser failed:", err);
      setUser(null);
      setCustomer(null);
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchUser();

    const { data } = supabase.auth.onAuthStateChange((event: string) => {
      if (event === "SIGNED_IN" || event === "USER_UPDATED") {
        // Deferred so we don't call Supabase inside its own auth callback
        setTimeout(() => {
          fetchUser();
        }, 0);
      } else if (event === "SIGNED_OUT") {
        setUser(null);
        setCustomer(null);
        setLoading(false);
      }
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, [fetchUser, supabase]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    // Wait for the admin/customer rows before the caller redirects
    await fetchUser();
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
    setCustomer(null);
    setLoading(false);
  };

  const value: AuthContextType = {
    user,
    customer,
    isAdmin: !!user,
    isCustomer: !!customer,
    loading,
    signIn,
    signOut,
    refreshUser: fetchUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
