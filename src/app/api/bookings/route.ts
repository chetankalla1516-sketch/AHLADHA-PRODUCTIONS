import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const bookingSchema = z.object({
  customer_id: z.string().uuid(),
  service_id: z.string().uuid().optional().nullable(),
  package_id: z.string().uuid().optional().nullable(),
  event_date: z.string().datetime(),
  event_time: z.string().optional().nullable(),
  event_location: z.string().optional().nullable(),
  event_details: z.string().optional().nullable(),
  status: z.enum(["enquiry", "quoted", "confirmed", "rescheduled", "completed", "cancelled"]).default("enquiry"),
  payment_status: z.enum(["pending", "partial", "paid", "refunded", "failed"]).default("pending"),
  advance_amount: z.number().default(0),
  total_amount: z.number(),
  remaining_balance: z.number().default(0),
  coupon_code: z.string().optional().nullable(),
  discount_amount: z.number().default(0),
  notes: z.string().optional().nullable(),
});

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const customer_id = searchParams.get("customer_id");

    let query = supabase
      .from("bookings")
      .select("*, customers(name, email, phone), services(name), packages(name)")
      .order("created_at", { ascending: false });

    if (status) {
      query = query.eq("status", status);
    }
    if (customer_id) {
      query = query.eq("customer_id", customer_id);
    }

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const body = await request.json();

    const validatedData = bookingSchema.parse(body);

    // Check date availability
    const { data: existingBookings } = await supabase
      .from("bookings")
      .select("id, status")
      .eq("event_date", validatedData.event_date)
      .in("status", ["confirmed", "quoted"]);

    if (existingBookings && existingBookings.length > 0) {
      return NextResponse.json(
        { success: false, error: "This date is already booked or has a pending enquiry. Please choose another date." },
        { status: 409 }
      );
    }

    const { data, error } = await supabase
      .from("bookings")
      .insert(validatedData as any)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

