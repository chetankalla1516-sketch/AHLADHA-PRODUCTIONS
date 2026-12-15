import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  CreditCard,
  Image,
  FileText,
  Clock,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default async function CustomerDashboardPage() {
  const supabase = await createClient();

  // Get the current user's customer record
  const { data: { user: authUser } } = await supabase.auth.getUser();
  
  let customer: any = null;
  let bookings: any[] = [];
  let galleries: any[] = [];

  if (authUser) {
    const { data: customerData } = await supabase
      .from("customers")
      .select("*")
      .eq("user_id", authUser.id)
      .single();
    customer = customerData;

    if (customer) {
      const [bookingsResult, galleriesResult] = await Promise.all([
        supabase.from("bookings").select("*").eq("customer_id", customer.id).order("created_at", { ascending: false }),
        supabase.from("client_galleries").select("*").eq("customer_id", customer.id).order("created_at", { ascending: false }),
      ]);
      bookings = bookingsResult.data ?? [];
      galleries = galleriesResult.data ?? [];
    }
  }

  const totalBookings = bookings.length;
  const confirmedBookings = bookings.filter((b: any) => b.status === "confirmed").length;
  const pendingPayments = bookings
    .filter((b: any) => b.payment_status === "pending")
    .reduce((sum: number, b: any) => sum + (b.remaining_balance || 0), 0);
  const activeGalleries = galleries.filter((g: any) => g.is_active).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Client Portal</h1>
        <p className="text-gray-500">Welcome back, {customer?.name || "Customer"}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-brand-primary" />
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-gray-900">{totalBookings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
            <Badge variant="success">{confirmedBookings}</Badge>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-gray-900">{confirmedBookings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Balance</CardTitle>
            <CreditCard className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-gray-900">₹{pendingPayments.toLocaleString("en-IN")}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Galleries</CardTitle>
            <Image className="h-4 w-4 text-brand-primary" />
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-gray-900">{activeGalleries}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(bookings ?? []).slice(0, 5).map((b: any) => (
                <div key={b.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <div className="font-medium">{b.event_date}</div>
                    <div className="text-sm text-gray-500">{b.packages?.name || "Package not selected"}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={b.status === "confirmed" ? "success" : "default" as any}>
                      {b.status}
                    </Badge>
                    <Link href={`/account/bookings/${b.id}`} className="text-sm text-brand-primary hover:underline">
                      View details <ArrowRight className="h-3 w-3 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
              {(bookings ?? []).length === 0 && (
                <div className="text-center py-8 text-gray-500">No bookings yet.</div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Access</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/account/galleries" className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <Image className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-700">View My Galleries</span>
            </Link>
            <Link href="/account/bookings" className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-700">My Bookings</span>
            </Link>
            <Link href="/account/invoices" className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <FileText className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-700">Invoices & Receipts</span>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}