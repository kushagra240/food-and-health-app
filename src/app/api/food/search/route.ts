import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query");

    if (!query) {
      return NextResponse.json({ results: [] });
    }

    const supabase = createClient();

    // Use full-text search with to_tsquery
    const { data, error } = await supabase
      .from("food_logs")
      .select("food_name, calories, protein_g, carbs_g, fat_g, fiber_g")
      .textSearch("food_name", `${query.split(" ").join(" & ")}:*`)
      .limit(5);

    if (error) {
      throw error;
    }

    return NextResponse.json({ results: data || [] });
  } catch (error: any) {
    console.error("Search Food Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
