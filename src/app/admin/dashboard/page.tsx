import { Suspense } from "react";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  Image as ImageIcon,
  DollarSign,
  CreditCard,
  Camera,
  ArrowRight,
  FileText,
  Package,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <p className="text-sm text-gray-500">Loading dashboard...</p>
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  // Marks this component as rendered per request (live data)
  await connection();

  const supabase = await createClient();

  // Fetch counts for dashboard stats
  const [bookingsResult, galleriesResult] = await Promise.all([
    supabase.from("bookings").select("status, total_amount, payment_status, remaining_balance"),
    supabase.from("client_galleries").select("is_active"),
  ]);

  const bookings = bookingsResult.data ?? [];
  const galleries = galleriesResult.data ?? [];

  const totalEnquiries = bookings.length;
  const newEnquiries = bookings.filter((b: any) => b.status === "enquiry").length;
  const confirmedBookings = bookings.filter((b: any) => b.status === "confirmed").length;
  const completedProjects = bookings.filter((b: any) => b.status === "completed").length;
  const upcomingEvents = bookings.filter(
    (b: any) => b.status === "confirmed" || b.status === "quoted"
  ).length;
  const totalRevenue = bookings.reduce((sum: number, b: any) => sum + (b.total_amount || 0), 0);
  const pendingPayments = bookings
    .filter((b: any) => b.payment_status === "pending")
    .reduce((sum: number, b: any) => sum + (b.remaining_balance || 0), 0);
  const activeGalleries = galleries.filter((g: any) => g.is_active).length;

  const stats = [
    {
      title: "Total Enquiries",
      value: totalEnquiries.toString(),
      icon: Calendar,
      color: "text-brand-primary",
      bg: "bg-brand-light",
      href: "/admin/bookings",
    },
    {
      title: "New Enquiries",
      value: newEnquiries.toString(),
      icon: Clock,
      color: "text-orange-500",
      bg: "bg-orange-50",
      href: "/admin/bookings?status=enquiry",
    },
    {
      title: "Confirmed Bookings",
      value: confirmedBookings.toString(),
      icon: Calendar,
      color: "text-green-500",
      bg: "bg-green-50",
      href: "/admin/bookings?status=confirmed",
    },
    {
      title: "Upcoming Events",
      value: upcomingEvents.toString(),
      icon: Clock,
      color: "text-blue-500",
      bg: "bg-blue-50",
      href: "/admin/bookings",
    },
    {
      title: "Completed Projects",
      value: completedProjects.toString(),
      icon: ImageIcon,
      color: "text-purple-500",
      bg: "bg-purple-50",
      href: "/admin/bookings?status=completed",
    },
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: DollarSign,
      color: "text-emerald-500",
      bg: "bg-emerald-50",
      href: "/admin/payments",
    },
    {
      title: "Pending Payments",
      value: `₹${pendingPayments.toLocaleString("en-IN")}`,
      icon: CreditCard,
      color: "text-amber-500",
      bg: "bg-amber-50",
      href: "/admin/payments?status=pending",
    },
    {
      title: "Active Galleries",
      value: activeGalleries.toString(),
      icon: Camera,
      color: "text-brand-primary",
      bg: "bg-brand-light",
      href: "/admin/galleries",
    },
  ];

  // Recent bookings
  const { data: recentBookings } = await supabase
    .from("bookings")
    .select("*, customers(name, email, phone)")
    .order("created_at", { ascending: false })
    .limit(5);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Overview of your photography business</p>
        </div>
        <div className="flex gap-2">
          <a href="/admin/bookings/new" className="inline-flex items-center justify-center rounded-md border border-transparent bg-brand-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors">
            New Booking Enquiry
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            </CardContent>
            <CardFooter className="pt-2">
              <Link
                href={stat.href}
                className="text-xs text-brand-primary hover:underline flex items-center gap-1"
              >
                View details <ArrowRight className="h-3 w-3" />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Event Date</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {(recentBookings ?? []).map((booking: any) => (
                    <tr key={booking.id} className="border-b border-gray-100">
                      <td className="py-3">{booking.customers?.name || "Unknown Customer"}</td>
                      <td className="py-3">{booking.event_date}</td>
                      <td className="py-3">
                        <Badge variant={booking.status === "confirmed" ? "success" : "default"}>
                          {booking.status}
                        </Badge>
                      </td>
                      <td className="py-3">₹{booking.total_amount || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/admin/bookings/new" className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-700">New Booking Enquiry</span>
            </Link>
            <Link href="/admin/packages" className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <Package className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-700">Manage Packages</span>
            </Link>
            <Link href="/admin/galleries" className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <Camera className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-700">Client Galleries</span>
            </Link>
            <Link href="/admin/invoices" className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <FileText className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-700">Create Invoice</span>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}