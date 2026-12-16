import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { id } = await params;
    const { data, error } = await supabase
      .from("gallery_media")
      .select("*, media_assets(*)")
      .eq("gallery_id", id)
      .order("sort_order", { ascending: true });

    if (error) throw error;

    // Transform data to match frontend expectation
    const media = (data || []).map((gm: any) => ({
      ...gm.media_assets,
      album_name: gm.album_name,
    }));

    return NextResponse.json({ success: true, data: media });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}