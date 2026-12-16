import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const selectionSchema = z.object({
  gallery_id: z.string().uuid(),
  customer_id: z.string().uuid(),
  status: z.enum(["draft", "submitted", "approved", "revision_requested"]).default("draft"),
  comments: z.string().optional().nullable(),
});

const selectionItemSchema = z.object({
  selection_id: z.string().uuid(),
  media_asset_id: z.string().uuid(),
  is_favourite: z.boolean().default(false),
  is_for_album: z.boolean().default(false),
  notes: z.string().optional().nullable(),
});

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const gallery_id = searchParams.get("gallery_id");
    const customer_id = searchParams.get("customer_id");
    const status = searchParams.get("status");

    let query = supabase
      .from("photo_selections")
      .select("*, photo_selection_items(*, media_assets(*))")
      .order("created_at", { ascending: false });

    if (gallery_id) query = query.eq("gallery_id", gallery_id);
    if (customer_id) query = query.eq("customer_id", customer_id);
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

    const validatedData = selectionSchema.parse(body);

    const { data, error } = await (supabase as any)
      .from("photo_selections")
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
