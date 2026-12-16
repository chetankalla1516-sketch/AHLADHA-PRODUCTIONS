import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const range = searchParams.get("range") || "30d"; // 7d, 30d, 90d, 1y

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

    // Fetch bookings in range
    const { data: bookings, error: bookingsError } = await supabase
      .from("bookings")
      .select("*, customers(*), packages(*), services(*)")
      .gte("created_at", startISO)
      .order("created_at", { ascending: true });

    if (bookingsError) throw bookingsError;

    // Fetch galleries in range
    const { data: galleries, error: galleriesError } = await supabase
      .from("client_galleries")
      .select("*, customers(*)")
      .gte("created_at", startISO)
      .order("created_at", { ascending: true });

    if (galleriesError) throw galleriesError;

    // Compute metrics
    const totalBookings = bookings?.length || 0;
    const totalRevenue = (bookings || []).reduce(
      (sum: number, b: any) => sum + (Number(b.total_amount) || 0),
      0
    );
    const totalPaid = (bookings || []).reduce(
      (sum: number, b: any) => sum + (Number(b.amount_paid) || 0),
      0
    );
    const pendingBalance = totalRevenue - totalPaid;
    const totalGalleries = galleries?.length || 0;

    // Bookings by status
    const statusCounts: Record<string, number> = {};
    (bookings || []).forEach((b: any) => {
      const s = b.status || "unknown";
      statusCounts[s] = (statusCounts[s] || 0) + 1;
    });

    // Bookings by day (for chart)
    const dailyCounts: Record<string, number> = {};
    (bookings || []).forEach((b: any) => {
      const day = b.created_at?.split("T")[0] || "unknown";
      dailyCounts[day] = (dailyCounts[day] || 0) + 1;
    });

    // Top packages
    const packageCounts: Record<string, number> = {};
    (bookings || []).forEach((b: any) => {
      const p = b.packages?.name || "Unknown";
      packageCounts[p] = (packageCounts[p] || 0) + 1;
    });

    const topPackages = Object.entries(packageCounts)
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    const dailySeries = Object.entries(dailyCounts)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({ date, count }));

    return NextResponse.json({
      success: true,
      data: {
        range,
        totalBookings,
        totalRevenue,
        totalPaid,
        pendingBalance,
        totalGalleries,
        statusCounts,
        topPackages,
        dailySeries,
        recentBookings: (bookings || []).slice(-10),
        recentGalleries: (galleries || []).slice(-10),
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
