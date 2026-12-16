import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const gallerySchema = z.object({
  booking_id: z.string().uuid().optional().nullable(),
  customer_id: z.string().uuid(),
  name: z.string().min(1),
  slug: z.string().min(1),
  password_hash: z.string().optional().nullable(),
  expires_at: z.string().optional().nullable(),
  download_enabled: z.boolean().default(true),
  is_active: z.boolean().default(true),
});

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("client_galleries")
      .select("*, customers(name, email)")
      .order("created_at", { ascending: false });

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

    const validatedData = gallerySchema.parse(body);

    const { data, error } = await supabase
      .from("client_galleries")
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

