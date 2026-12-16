import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const taskSchema = z.object({
  booking_id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  stage: z.string().min(1),
  status: z.enum(["pending", "in_progress", "completed", "blocked"]).default("pending"),
  assigned_to: z.string().optional().nullable(),
  due_date: z.string().optional().nullable(),
  internal_notes: z.string().optional().nullable(),
});

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const booking_id = searchParams.get("booking_id");
    const stage = searchParams.get("stage");
    const status = searchParams.get("status");

    let query = supabase
      .from("project_tasks")
      .select("*")
      .order("created_at", { ascending: true });

    if (booking_id) query = query.eq("booking_id", booking_id);
    if (stage) query = query.eq("stage", stage);
    if (status) query = query.eq("status", status);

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

    const validatedData = taskSchema.parse(body);

    const { data, error } = await (supabase as any)
      .from("project_tasks")
      .insert(validatedData)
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
