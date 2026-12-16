import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const packageSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().nullable(),
  short_description: z.string().optional().nullable(),
  type: z.enum(["photography", "videography", "combined"]),
  starting_price: z.number(),
  promotional_price: z.number().optional().nullable(),
  is_featured: z.boolean().default(false),
  is_active: z.boolean().default(true),
  coverage_hours: z.number().optional().nullable(),
  edited_photos: z.number().optional().nullable(),
  edited_videos: z.number().optional().nullable(),
  album_included: z.boolean().default(false),
  cinematic_video: z.boolean().default(false),
  additional_photographers: z.number().optional().nullable(),
  additional_videographers: z.number().optional().nullable(),
  drone_coverage: z.boolean().default(false),
  extra_hours: z.number().optional().nullable(),
  addons: z.array(z.string()).optional().nullable(),
  seo_title: z.string().optional().nullable(),
  seo_description: z.string().optional().nullable(),
  sort_order: z.number().default(0),
});

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const is_active = searchParams.get("is_active");
    const is_featured = searchParams.get("is_featured");

    let query = supabase
      .from("packages")
      .select("*, package_features(*), package_addons(*)")
      .order("sort_order", { ascending: true });

    if (is_active !== null) {
      query = query.eq("is_active", is_active === "true");
    }
    if (is_featured !== null) {
      query = query.eq("is_featured", is_featured === "true");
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

    const validatedData = packageSchema.parse(body);

    const { data, error } = await supabase
      .from("packages")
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

