import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const bookingUpdateSchema = z.object({
  service_id: z.string().uuid().optional().nullable(),
  package_id: z.string().uuid().optional().nullable(),
  event_date: z.string().datetime().optional(),
  event_time: z.string().optional().nullable(),
  event_location: z.string().optional().nullable(),
  event_details: z.string().optional().nullable(),
  status: z.enum(["enquiry", "quoted", "confirmed", "rescheduled", "completed", "cancelled"]).optional(),
  payment_status: z.enum(["pending", "partial", "paid", "refunded", "failed"]).optional(),
  advance_amount: z.number().optional(),
  total_amount: z.number().optional(),
  remaining_balance: z.number().optional(),
  coupon_code: z.string().optional().nullable(),
  discount_amount: z.number().optional(),
  notes: z.string().optional().nullable(),
  admin_notes: z.string().optional().nullable(),
  assigned_photographer: z.string().optional().nullable(),
  assigned_editor: z.string().optional().nullable(),
  workflow_stage: z.string().optional().nullable(),
});

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { id } = await params;
    const { data, error } = await supabase
      .from("bookings")
      .select("*, customers(*), services(*), packages(*)")
      .eq("id", id)
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const body = await request.json();
    const { id } = await params;

    const validatedData = bookingUpdateSchema.parse(body);

    const { data, error } = await (supabase as any)
      .from("bookings")
      .update(validatedData)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { id } = await params;
    const { error } = await supabase.from("bookings").delete().eq("id", id);

    if (error) throw error;

    return NextResponse.json({ success: true, message: "Booking deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}