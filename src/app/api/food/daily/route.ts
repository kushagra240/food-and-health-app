import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });

    const supabase = createClient();
    
    // Get start of today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { data: logs, error } = await supabase
      .from("food_logs")
      .select("*")
      .eq("user_id", userId)
      .gte("logged_at", today.toISOString());

    if (error) throw error;

    const summary = {
      calories: 0,
      protein_g: 0,
      carbs_g: 0,
      fat_g: 0,
      fiber_g: 0,
      logs: logs || []
    };

    logs?.forEach(log => {
      summary.calories += log.calories || 0;
      summary.protein_g += log.protein_g || 0;
      summary.carbs_g += log.carbs_g || 0;
      summary.fat_g += log.fat_g || 0;
      summary.fiber_g += log.fiber_g || 0;
    });

    const { data: profile } = await supabase
      .from("users_profile")
      .select("daily_calorie_target")
      .eq("id", userId)
      .single();

    return NextResponse.json({
      summary,
      target: profile?.daily_calorie_target || 2000
    });
  } catch (error: any) {
    console.error("Daily summary error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
