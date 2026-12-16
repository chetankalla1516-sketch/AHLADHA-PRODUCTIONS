import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const packageUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  description: z.string().optional().nullable(),
  short_description: z.string().optional().nullable(),
  type: z.enum(["photography", "videography", "combined"]).optional(),
  starting_price: z.number().optional(),
  promotional_price: z.number().optional().nullable(),
  is_featured: z.boolean().optional(),
  is_active: z.boolean().optional(),
  coverage_hours: z.number().optional().nullable(),
  edited_photos: z.number().optional().nullable(),
  edited_videos: z.number().optional().nullable(),
  album_included: z.boolean().optional(),
  cinematic_video: z.boolean().optional(),
  additional_photographers: z.number().optional().nullable(),
  additional_videographers: z.number().optional().nullable(),
  drone_coverage: z.boolean().optional(),
  extra_hours: z.number().optional().nullable(),
  addons: z.array(z.string()).optional().nullable(),
  seo_title: z.string().optional().nullable(),
  seo_description: z.string().optional().nullable(),
  sort_order: z.number().optional(),
});

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { id } = await params;
    const { data, error } = await supabase
      .from("packages")
      .select("*, package_features(*), package_addons(*)")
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

    const validatedData = packageUpdateSchema.parse(body);
    const { id } = await params;

    const { data, error } = await (supabase as any)
      .from("packages")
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
    const { error } = await supabase.from("packages").delete().eq("id", id);

    if (error) throw error;

    return NextResponse.json({ success: true, message: "Package deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}