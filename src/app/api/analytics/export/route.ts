import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "bookings"; // bookings, galleries, packages
    const range = searchParams.get("range") || "30d";

    const now = new Date();
    let startDate = new Date();
    switch (range) {
      case "7d":
        startDate.setDate(now.getDate() - 7);
        break;
      case "30d":
        startDate.setDate(now.getDate() - 30);
        break;
      case "90d":
        startDate.setMonth(now.getMonth() - 3);
        break;
      case "1y":
        startDate.setFullYear(now.getFullYear() - 1);
        break;
    }
    const startISO = startDate.toISOString();

    let rows: any[] = [];
    let headers: string[] = [];
    let filename = "";

    if (type === "bookings") {
      filename = `bookings_${range}.csv`;
      headers = [
        "ID",
        "Customer",
        "Email",
        "Phone",
        "Service",
        "Package",
        "Event Date",
        "Event Location",
        "Status",
        "Total Amount",
        "Amount Paid",
        "Payment Status",
        "Payment Method",
        "Created At",
      ];
      const { data, error } = await supabase
        .from("bookings")
        .select("*, customers(*), packages(*), services(*)")
        .gte("created_at", startISO)
        .order("created_at", { ascending: false });

      if (error) throw error;

      rows = (data || []).map((b: any) => [
        b.id,
        b.customers?.name || "",
        b.customers?.email || "",
        b.customers?.phone || "",
        b.services?.name || "",
        b.packages?.name || "",
        b.event_date || "",
        b.event_location || "",
        b.status || "",
        b.total_amount || 0,
        b.amount_paid || 0,
        b.payment_status || "",
        b.payment_method || "",
        b.created_at || "",
      ]);
    } else if (type === "galleries") {
      filename = `galleries_${range}.csv`;
      headers = [
        "ID",
        "Customer",
        "Email",
        "Gallery Name",
        "Slug",
        "Is Active",
        "Download Enabled",
        "Expires At",
        "Created At",
      ];
      const { data, error } = await supabase
        .from("client_galleries")
        .select("*, customers(*)")
        .gte("created_at", startISO)
        .order("created_at", { ascending: false });

      if (error) throw error;

      rows = (data || []).map((g: any) => [
        g.id,
        g.customers?.name || "",
        g.customers?.email || "",
        g.name || "",
        g.slug || "",
        g.is_active ? "Yes" : "No",
        g.download_enabled ? "Yes" : "No",
        g.expires_at || "",
        g.created_at || "",
      ]);
    } else if (type === "packages") {
      filename = `packages.csv`;
      headers = [
        "ID",
        "Name",
        "Slug",
        "Type",
        "Starting Price",
        "Promotional Price",
        "Is Featured",
        "Is Active",
        "Coverage Hours",
        "Created At",
      ];
      const { data, error } = await supabase.from("packages").select("*").order("created_at", { ascending: false });

      if (error) throw error;

      rows = (data || []).map((p: any) => [
        p.id,
        p.name || "",
        p.slug || "",
        p.type || "",
        p.starting_price || 0,
        p.promotional_price || "",
        p.is_featured ? "Yes" : "No",
        p.is_active ? "Yes" : "No",
        p.coverage_hours || "",
        p.created_at || "",
      ]);
    }

    // Build CSV
    const escapeCsv = (val: any) => {
      const s = String(val == null ? "" : val);
      if (s.includes(",") || s.includes('"') || s.includes("\n")) {
        return `"${s.replace(/"/g, '""')}"`;
      }
      return s;
    };

    const csv = [headers.map(escapeCsv).join(","), ...rows.map((r) => r.map(escapeCsv).join(","))].join("\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
