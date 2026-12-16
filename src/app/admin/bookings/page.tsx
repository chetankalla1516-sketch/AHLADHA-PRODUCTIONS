"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Plus, Edit, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const statusColors: Record<string, string> = {
  enquiry: "outline",
  quoted: "secondary",
  confirmed: "success",
  rescheduled: "warning",
  completed: "success",
  cancelled: "destructive",
};

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, } },
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    fetchBookings();
  }, [filterStatus]);

  async function fetchBookings() {
    setLoading(true);
    try {
      let url = "/api/bookings";
      if (filterStatus) {
        url += `?status=${filterStatus}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setBookings(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const statuses = ["enquiry", "quoted", "confirmed", "rescheduled", "completed", "cancelled"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Booking Management</h1>
          <p className="text-gray-500">Manage all booking enquiries and confirmations</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/bookings/new">
            <Button variant="brand">
              <Plus className="h-4 w-4 mr-2" /> New Enquiry
            </Button>
          </Link>
        </div>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="flex flex-col md:flex-row gap-4"
      >
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input placeholder="Search bookings..." className="pl-9" />
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setFilterStatus("")}>
            <Calendar className="h-4 w-4 mr-2" /> All
          </Button>
          {statuses.map((s) => (
            <Button
              key={s}
              variant={(statusColors as any)[s === filterStatus ? s : "default"]}
              onClick={() => setFilterStatus(s)}
              size="sm"
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </Button>
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
      >
        <Card>
          <CardHeader>
            <CardTitle>Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="p-8 text-center text-gray-500">Loading...</div>
            ) : bookings.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No bookings found.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Event Date</TableHead>
                      <TableHead>Package</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((b: any, i) => (
                      <motion.tr
                        key={b.id}
                        variants={rowVariants}
                        style={{ transitionDelay: `${i * 0.05}s` }}
                      >
                        <TableCell>
                          <div className="font-medium">{b.customers?.name || "Unknown"}</div>
                          <div className="text-xs text-gray-500">{b.customers?.phone || ""}</div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{b.event_date}</div>
                          <div className="text-xs text-gray-500">{b.event_time || ""}</div>
                        </TableCell>
                        <TableCell>{b.packages?.name || "Not selected"}</TableCell>
                        <TableCell>
                          <Badge variant={(statusColors as any)[b.status] || "secondary"}>
                            {b.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={b.payment_status === "paid" ? "success" : "warning"}>
                            {b.payment_status}
                          </Badge>
                        </TableCell>
                        <TableCell>₹{b.total_amount || 0}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/admin/bookings/${b.id}`}>
                              <Edit className="h-4 w-4" />
                            </Link>
                          </Button>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

