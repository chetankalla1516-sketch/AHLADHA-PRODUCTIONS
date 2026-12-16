"use client";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  CreditCard,
  Image as ImageIcon,
  FileText,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const statCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4, },
  }),
};

export default async function CustomerDashboardPage() {
  const supabase = createBrowserSupabaseClient();

  // Get logged-in user
  const {
    data: { user: authUser },
    error: authError,
  } = await supabase.auth.getUser();

  let customer: any = null;
  let bookings: any[] = [];
  let galleries: any[] = [];

  if (authError) {
    console.error("Authentication error:", authError);
  }

  // Fetch customer details
  if (authUser) {
    const { data: customerData, error: customerError } =
      await supabase
        .from("customers")
        .select("*")
        .eq("user_id", authUser.id)
        .maybeSingle();

    if (customerError) {
      console.error("Customer fetch error:", customerError);
    } else {
      customer = customerData;
    }

    // Fetch bookings and galleries
    if (customer?.id) {
      const [bookingsResult, galleriesResult] = await Promise.all([
        supabase
          .from("bookings")
          .select("*")
          .eq("customer_id", customer.id)
          .order("created_at", { ascending: false }),

        supabase
          .from("client_galleries")
          .select("*")
          .eq("customer_id", customer.id)
          .order("created_at", { ascending: false }),
      ]);

      if (bookingsResult.error) {
        console.error("Bookings fetch error:", bookingsResult.error);
      } else {
        bookings = bookingsResult.data ?? [];
      }

      if (galleriesResult.error) {
        console.error("Galleries fetch error:", galleriesResult.error);
      } else {
        galleries = galleriesResult.data ?? [];
      }
    }
  }

  // Dashboard statistics
  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "confirmed"
  ).length;

  const pendingPayments = bookings
    .filter((booking) => booking.payment_status === "pending")
    .reduce(
      (sum, booking) =>
        sum + (Number(booking.remaining_balance) || 0),
      0
    );

  const activeGalleries = galleries.filter(
    (gallery) => gallery.is_active === true
  ).length;

  return (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">
            Client Portal
          </h1>

          <p className="text-gray-500">
            Welcome back, {customer?.name || "Customer"}
          </p>
        </div>
      </motion.div>

      {/* Statistics Cards */}
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {/* Total Bookings */}
        <motion.div
          variants={statCardVariants}
          custom={0}
          whileHover={{ y: -5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Bookings
              </CardTitle>
              <Calendar className="h-4 w-4 text-brand-primary" />
            </CardHeader>

            <CardContent className="pt-0">
              <div className="text-2xl font-bold text-gray-900">
                {totalBookings}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Confirmed Bookings */}
        <motion.div
          variants={statCardVariants}
          custom={1}
          whileHover={{ y: -5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Confirmed
              </CardTitle>
              <Badge variant="success">
                {confirmedBookings}
              </Badge>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="text-2xl font-bold text-gray-900">
                {confirmedBookings}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pending Payments */}
        <motion.div
          variants={statCardVariants}
          custom={2}
          whileHover={{ y: -5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Pending Balance
              </CardTitle>
              <CreditCard className="h-4 w-4 text-amber-500" />
            </CardHeader>

            <CardContent className="pt-0">
              <div className="text-2xl font-bold text-gray-900">
                ₹{pendingPayments.toLocaleString("en-IN")}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Galleries */}
        <motion.div
          variants={statCardVariants}
          custom={3}
          whileHover={{ y: -5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Galleries
              </CardTitle>
              <ImageIcon className="h-4 w-4 text-brand-primary" />
            </CardHeader>

            <CardContent className="pt-0">
              <div className="text-2xl font-bold text-gray-900">
                {activeGalleries}
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </motion.div>

      {/* Recent Bookings and Quick Access */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

        {/* Recent Bookings */}
        <motion.div
          variants={statCardVariants}
          custom={4}
          whileHover={{ y: -5 }}
        >
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Bookings</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">

                {bookings.slice(0, 5).map((booking) => (
                  <motion.div
                    key={booking.id}
                    whileHover={{ x: -5 }}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="font-medium">
                        {booking.event_date
                          ? new Date(booking.event_date).toLocaleDateString(
                              "en-IN"
                            )
                          : "Date not available"}
                      </div>

                      <div className="text-sm text-gray-500">
                        {booking.packages?.name || "Package not selected"}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          booking.status === "confirmed"
                            ? "success"
                            : "default"
                        }
                      >
                        {booking.status || "Pending"}
                      </Badge>

                      <Link
                        href={`/account/bookings/${booking.id}`}
                        className="whitespace-nowrap text-sm text-brand-primary hover:underline"
                      >
                        View details
                        <ArrowRight className="ml-1 inline h-3 w-3" />
                      </Link>
                    </div>
                  </motion.div>
                ))}

                {bookings.length === 0 && (
                  <div className="py-8 text-center text-gray-500">
                    No bookings yet.
                  </div>
                )}

              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Access */}
        <motion.div
          variants={statCardVariants}
          custom={5}
          whileHover={{ y: -5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Access</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">

              <Link
                href="/account/galleries"
                className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:bg-gray-50"
              >
                <ImageIcon className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-700">
                  View My Galleries
                </span>
              </Link>

              <Link
                href="/account/bookings"
                className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:bg-gray-50"
              >
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-700">
                  My Bookings
                </span>
              </Link>

              <Link
                href="/account/invoices"
                className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:bg-gray-50"
              >
                <FileText className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-700">
                  Invoices & Receipts
                </span>
              </Link>

            </CardContent>
          </Card>
        </motion.div>

      </div>
    </div>
  );
}

