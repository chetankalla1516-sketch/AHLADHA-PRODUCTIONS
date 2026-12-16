"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Calendar, Users, CreditCard, Image, Clock, Activity, TrendingUp } from "lucide-react";

const statVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4, },
  }),
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any[]>([]);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const [bookingsRes, galleriesRes] = await Promise.all([
        fetch("/api/bookings").then((r) => r.json()),
        fetch("/api/galleries").then((r) => r.json()),
      ]);
      const bookings = bookingsRes?.data || [];
      const galleries = galleriesRes?.data || [];

      setStats([
        { label: "Total Bookings", value: bookings.length, icon: Activity, color: "text-brand-primary", bg: "bg-brand-primary/10" },
        { label: "Total Revenue", value: `₹${bookings.reduce((s: number, b: any) => s + (Number(b.total_amount) || 0), 0).toLocaleString("en-IN")}`, icon: CreditCard, color: "text-emerald-500", bg: "bg-emerald-500/10" },
        { label: "Active Galleries", value: galleries.filter((g: any) => g.is_active).length, icon: Image, color: "text-rose-500", bg: "bg-rose-500/10" },
        { label: "Pending Payments", value: bookings.filter((b: any) => b.payment_status === "pending").length, icon: Clock, color: "text-orange-500", bg: "bg-orange-500/10" },
      ]);
      setRecentBookings(bookings.slice(0, 5));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500">Manage your photography business</p>
        </div>
        <Button variant="brand">
          <Calendar className="mr-2 h-4 w-4" /> New Booking
        </Button>
      </div>

      {loading ? (
        <div className="h-96 flex items-center justify-center">
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
            <Calendar className="h-12 w-12 text-brand-primary animate-spin" />
          </motion.div>
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={statVariants}
                custom={i}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="p-5 hover:border-brand-primary/50 transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.bg}`}>
                      <stat.icon className="h-5 w-5 {stat.color}" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Recent Bookings */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Event Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentBookings.length > 0 ? (
                      recentBookings.map((b: any) => (
                        <motion.tr
                          key={b.id}
                          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                          initial="hidden"
                          animate="visible"
                        >
                          <TableCell className="font-medium">{b.customers?.name || "—"}</TableCell>
                          <TableCell>{b.services?.name || "—"}</TableCell>
                          <TableCell>{b.event_date || "—"}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{b.status || "—"}</Badge>
                          </TableCell>
                          <TableCell className="text-right">{b.total_amount ? `₹${Number(b.total_amount).toLocaleString("en-IN")}` : "—"}</TableCell>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="p-4 align-middle text-center text-gray-500 py-8">
                          No recent bookings.
                        </td>
                      </tr>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

