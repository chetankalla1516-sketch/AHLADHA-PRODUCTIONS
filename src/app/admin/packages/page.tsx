"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Plus, Edit, Trash2, Package, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import Link from "next/link";

interface Package {
  id: string;
  name: string;
  slug: string;
  type: string;
  starting_price: number;
  promotional_price: number | null;
  is_featured: boolean;
  is_active: boolean;
  description: string | null;
}

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, } },
};

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Package | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPackages();
  }, []);

  async function fetchPackages() {
    setLoading(true);
    try {
      const res = await fetch("/api/packages");
      const data = await res.json();
      setPackages(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const filtered = packages.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  async function toggleActive(id: string, current: boolean) {
    await fetch(`/api/packages/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !current }),
    });
    fetchPackages();
  }

  async function deletePackage(id: string) {
    if (!confirm("Are you sure you want to delete this package?")) return;
    await fetch(`/api/packages/${id}`, { method: "DELETE" });
    fetchPackages();
  }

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
          <h1 className="font-display text-2xl font-bold text-gray-900">Package Management</h1>
          <p className="text-gray-500">Create and manage pricing packages</p>
        </div>
        <Button variant="brand" onClick={() => { setEditing(null); setOpen(true); }}>
          <Plus className="h-4 w-4 mr-2" /> Add Package
        </Button>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="relative"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search packages..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
      >
        <Card>
          <CardHeader>
            <CardTitle>Packages</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="p-8 text-center text-gray-500">Loading...</div>
            ) : filtered.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No packages found.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Featured</TableHead>
                      <TableHead>Active</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((p: Package, i) => (
                      <motion.tr
                        key={p.id}
                        variants={rowVariants}
                        style={{ transitionDelay: `${i * 0.05}s` }}
                      >
                        <TableCell>
                          <div className="font-medium">{p.name}</div>
                          <div className="text-xs text-gray-500">{p.slug}</div>
                        </TableCell>
                        <TableCell>{p.type}</TableCell>
                        <TableCell>
                          <div className="font-medium">₹{p.starting_price.toLocaleString("en-IN")}</div>
                          {p.promotional_price && (
                            <div className="text-xs text-brand-primary line-through">
                              ₹{p.promotional_price.toLocaleString("en-IN")}
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant={p.is_featured ? "brand" : "secondary" as any}>
                            {p.is_featured ? "Yes" : "No"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={p.is_active ? "success" : "destructive" as any}
                            onClick={() => toggleActive(p.id, p.is_active)}
                          >
                            {p.is_active ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" onClick={() => { setEditing(p); setOpen(true); }}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => deletePackage(p.id)} className="text-red-500 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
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

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Package" : "Add Package"}</DialogTitle>
              <DialogDescription>
                Manage package details and pricing
              </DialogDescription>
            </DialogHeader>
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              setOpen(false);
            }}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Package Name</Label>
                  <Input defaultValue={editing?.name || ""} />
                </div>
                <div className="space-y-2">
                  <Label>Package Type</Label>
                  <select defaultValue={editing?.type || "photography"} className="w-full p-2 border border-input rounded-md bg-background">
                    <option>photography</option>
                    <option>videography</option>
                    <option>combined</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Starting Price (₹)</Label>
                <Input type="number" defaultValue={editing?.starting_price || 0} />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Promotional Price (₹)</Label>
                  <Input type="number" defaultValue={editing?.promotional_price || 0} />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input defaultValue={editing?.description || ""} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editing?.is_featured || false}
                  className="rounded-md"
                />
                <Label>Featured Package</Label>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button variant="brand" type="submit">
                  Save Package
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </motion.div>
    </motion.div>
  );
}

