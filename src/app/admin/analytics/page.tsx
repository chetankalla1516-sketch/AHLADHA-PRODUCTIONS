"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Activity, Camera, Users, CreditCard, Clock, LayoutGrid, Image, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, } },
};

const cardHover = {
  rest: { scale: 1, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" },
  hover: { scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" },
};

interface AnalyticsData {
  totalBookings: number;
  totalRevenue: number;
  totalPaid: number;
  pendingBalance: number;
  totalGalleries: number;
  statusCounts: Record<string, number>;
  topPackages: Array<{ name: string; count: number }>;
  dailySeries: Array<{ date: string; count: number }>;
  recentBookings: any[];
  recentGalleries: any[];
}

const METRIC_CARDS = [
  { label: "Total Bookings", value: "0", icon: Activity, color: "text-blue-500", border: "border-blue-500/20" },
  { label: "Total Revenue", value: "₹0", icon: CreditCard, color: "text-emerald-500", border: "border-emerald-500/20" },
  { label: "Amount Paid", value: "₹0", icon: CreditCard, color: "text-purple-500", border: "border-purple-500/20" },
  { label: "Pending Balance", value: "₹0", icon: Clock, color: "text-orange-500", border: "border-orange-500/20" },
  { label: "Galleries", value: "0", icon: Image, color: "text-rose-500", border: "border-rose-500/20" },
];

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState("30d");

  useEffect(() => {
    fetchAnalytics();
  }, [range]);

  async function fetchAnalytics() {
    setLoading(true);
    try {
      const res = await fetch(`/api/analytics?range=${range}`);
      const json = await res.json();
      if (json.success) setData(json.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function exportCSV(type: string) {
    const res = await fetch(`/api/analytics/export?type=${type}&range=${range}`);
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ahladha-${type}-${range}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }

  const currency = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
          <Activity className="h-8 w-8 text-brand-primary" />
        </motion.div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-text-muted">
        Failed to load analytics.
      </div>
    );
  }

  const maxDaily = Math.max(1, ...data.dailySeries.map((d) => d.count));
  const statusEntries = Object.entries(data.statusCounts);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-text-primary">Analytics & Reports</h1>
          <p className="text-text-muted">Track bookings, revenue, and gallery performance</p>
        </div>
        <div className="flex gap-2">
          <Select
            value={range}
            onValueChange={setRange}
          >
            <SelectTrigger>
              <SelectValue placeholder={range} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="90d">Last 90 Days</SelectItem>
              <SelectItem value="1y">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => exportCSV("bookings")} size="sm">
            <Download className="h-4 w-4 mr-2" /> Export Bookings CSV
          </Button>
          <Button variant="outline" onClick={() => exportCSV("galleries")} size="sm">
            <Download className="h-4 w-4 mr-2" /> Export Galleries CSV
          </Button>
          <Button variant="outline" onClick={() => exportCSV("packages")} size="sm">
            <Download className="h-4 w-4 mr-2" /> Export Packages CSV
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-3 gap-4 mb-6"
      >
        {METRIC_CARDS.map((m, i) => {
          const val =
            i === 0 ? data.totalBookings :
            i === 1 ? data.totalRevenue :
            i === 2 ? data.totalPaid :
            i === 3 ? data.pendingBalance :
            data.totalGalleries;
          return (
            <motion.div
              key={m.label}
              variants={staggerItem}
              custom={i}
              whileHover={cardHover.hover}
              whileTap={{ scale: 0.98 }}
              className="p-5 hover:border-brand-primary/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-muted">{m.label}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">
                    {typeof val === "number" ? currency(val) : val}
                  </p>
                </div>
                <div className={cn("p-2 rounded-lg", m.border, m.color.replace("text-", "bg-") + "/10")}>
                  <m.icon className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Bookings by Status */}
        <motion.div
          variants={staggerItem}
          whileHover={cardHover.hover}
          whileTap={{ scale: 0.98 }}
          className="col-span-1 md:col-span-1"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-4 w-4" /> Bookings by Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                {statusEntries.length > 0 ? (
                  statusEntries.map(([status, count]) => {
                    const pct = data.totalBookings > 0 ? Math.round((count / data.totalBookings) * 100) : 0;
                    return (
                      <motion.div
                        key={status}
                        whileHover={{ x: -5 }}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="w-24">
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </Badge>
                        </div>
                        <div className="w-24 bg-accent/50 rounded-full h-2">
                          <div
                            className="h-full bg-brand-primary rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-text-primary">{count}</span>
                      </motion.div>
                    );
                  })
                ) : (
                  <p className="text-text-muted text-sm">No data</p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Daily Bookings Chart */}
        <motion.div
          variants={staggerItem}
          whileHover={cardHover.hover}
          whileTap={{ scale: 0.98 }}
          className="col-span-1 md:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-4 w-4" /> Bookings Over Time
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="h-48 flex items-end gap-1 w-full">
                {data.dailySeries.map((d) => {
                  const h = Math.round((d.count / maxDaily) * 100);
                  return (
                    <motion.div
                      key={d.date}
                      whileHover={{ scaleY: 1.2 }}
                      className="flex-1 bg-brand-primary/10 rounded-t flex flex-col items-center justify-end relative group cursor-pointer"
                      style={{ height: `${Math.max(h, 10)}%` }}
                    >
                      <div className="w-full bg-brand-primary rounded-full transition-all" style={{ width: `${Math.min(h, 100)}%`, height: `${Math.max(h, 10)}%` }}></div>
                      <span className="text-[10px] text-text-muted mt-1">{d.count}</span>
                    </motion.div>
                  );
                })}
              </div>
              <div className="flex justify-between text-[10px] text-text-muted mt-2 px-1">
                {data.dailySeries.length > 0 && (
                  <>
                    <span>{data.dailySeries[0].date}</span>
                    <span>{data.dailySeries[Math.floor(data.dailySeries.length / 2)].date}</span>
                    <span>{data.dailySeries[data.dailySeries.length - 1].date}</span>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Top Packages */}
        <motion.div
          variants={staggerItem}
          whileHover={cardHover.hover}
          whileTap={{ scale: 0.98 }}
          className="col-span-1 md:col-span-1"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LayoutGrid className="h-4 w-4" /> Top Packages
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                {data.topPackages.length > 0 ? (
                  data.topPackages.map((p) => (
                    <motion.div
                      key={p.name}
                      whileHover={{ x: -5 }}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-text-primary">{p.name}</span>
                      <Badge variant="brand">{p.count}</Badge>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-text-muted text-sm">No data</p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Bookings */}
        <motion.div
          variants={staggerItem}
          whileHover={cardHover.hover}
          whileTap={{ scale: 0.98 }}
          className="col-span-2 md:col-span-2 lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> Recent Bookings
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.recentBookings.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Package</TableHead>
                        <TableHead>Event Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.recentBookings.map((b: any) => (
                        <motion.tr key={b.id} whileHover={{ x: -5 }}>
                          <TableCell className="font-medium">{b.customers?.name || "—"}</TableCell>
                          <TableCell>{b.packages?.name || "—"}</TableCell>
                          <TableCell>{b.event_date || "—"}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{b.status || "—"}</Badge>
                          </TableCell>
                          <TableCell className="text-right">{currency(Number(b.total_amount) || 0)}</TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="p-8 text-center text-text-muted">No recent bookings.</div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Galleries */}
        <motion.div
          variants={staggerItem}
          whileHover={cardHover.hover}
          whileTap={{ scale: 0.98 }}
          className="col-span-2 md:col-span-2 lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Image className="h-4 w-4" /> Recent Galleries
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.recentGalleries.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Gallery Name</TableHead>
                        <TableHead>Active</TableHead>
                        <TableHead className="text-right">Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.recentGalleries.map((g: any) => (
                        <motion.tr key={g.id} whileHover={{ x: -5 }}>
                          <TableCell className="font-medium">{g.customers?.name || "—"}</TableCell>
                          <TableCell>{g.name || "—"}</TableCell>
                          <TableCell>
                            <Badge variant={g.is_active ? "success" : "secondary" as any}>
                              {g.is_active ? "Active" : "Inactive"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">{new Date(g.created_at).toLocaleDateString()}</TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="p-8 text-center text-text-muted">No galleries yet.</div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

