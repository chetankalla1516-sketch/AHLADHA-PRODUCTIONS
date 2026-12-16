import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const serviceSchema = z.object({
  category_id: z.string().uuid().optional().nullable(),
  name: z.string().min(1),
  slug: z.string().min(1),
  short_description: z.string().optional().nullable(),
  full_description: z.string().optional().nullable(),
  image_url: z.string().optional().nullable(),
  is_active: z.boolean().default(true),
  sort_order: z.number().default(0),
  features: z.array(z.string()).optional().nullable(),
  starting_price: z.number().optional().nullable(),
  price_type: z.enum(["fixed", "custom"]).optional(),
});

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const is_active = searchParams.get("is_active");

    let query = supabase
      .from("services")
      .select("*, categories(*)")
      .order("sort_order", { ascending: true });

    if (is_active !== null) {
      query = query.eq("is_active", is_active === "true");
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

    const validatedData = serviceSchema.parse(body);

    const { data, error } = await supabase
      .from("services")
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

