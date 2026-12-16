import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const selectionUpdateSchema = z.object({
  status: z.enum(["draft", "submitted", "approved", "revision_requested"]).optional(),
  comments: z.string().optional().nullable(),
  submitted_at: z.string().optional().nullable(),
  approved_at: z.string().optional().nullable(),
});

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const body = await request.json();

    const validatedData = selectionUpdateSchema.parse(body);
    const { id } = await params;

    const { data, error } = await (supabase as any)
      .from("photo_selections")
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
    const { error } = await supabase.from("photo_selections").delete().eq("id", id);

    if (error) throw error;

    return NextResponse.json({ success: true, message: "Selection deleted" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}