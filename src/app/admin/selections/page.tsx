"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Image, Camera, Check, Clock, ArrowRight, Download } from "lucide-react";

export default function AdminSelectionsPage() {
  const [selections, setSelections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSelections();
  }, []);

  async function fetchSelections() {
    setLoading(true);
    try {
      const res = await fetch("/api/selections");
      const data = await res.json();
      setSelections(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function updateSelectionStatus(id: string, status: string) {
    await fetch(`/api/selections/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchSelections();
  }

  const statusColors: Record<string, string> = {
    draft: "secondary",
    submitted: "brand",
    approved: "success",
    revision_requested: "warning",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Photo Selections</h1>
          <p className="text-gray-500">Review and manage client photo selections</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" /> Export All Selections
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Client Photo Selections</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading...</div>
          ) : selections.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No photo selections found.</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Gallery</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Favourites</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selections.map((s: any) => (
                    <TableRow key={s.id}>
                      <TableCell>
                        <div className="font-medium">{s.customer_id}</div>
                      </TableCell>
                      <TableCell>{s.gallery_id}</TableCell>
                      <TableCell>
                        <Badge variant={(statusColors as any)[s.status] || "secondary"}>
                          {s.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {s.photo_selection_items?.length || 0} photos
                      </TableCell>
                      <TableCell>
                        {s.photo_selection_items?.filter((i: any) => i.is_favourite).length || 0}
                      </TableCell>
                      <TableCell>{s.submitted_at || "—"}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => updateSelectionStatus(s.id, s.status === "submitted" ? "approved" : s.status === "approved" ? "completed" : "submitted")}>
                          {s.status === "submitted" ? "Approve" : s.status === "approved" ? "Mark Complete" : "Reset"}
                        </Button>
                        <Button variant="ghost" size="sm" asChild>
                          <a href={`/gallery/${s.gallery_id}`}>
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}