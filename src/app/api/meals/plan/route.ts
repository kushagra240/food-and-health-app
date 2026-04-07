import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generatePersonalizedMealPlan } from "@/lib/vertex";

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();
    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    const supabase = createClient();

    // Fetch user profile
    const { data: profile, error: profileErr } = await supabase
      .from("users_profile")
      .select("*")
      .eq("id", userId)
      .single();

    if (profileErr) throw profileErr;

    // Check Stripe Plan (only Free gets 1, Pro gets unlimited, but we'll loosely gate it later or here)
    if (profile.stripe_plan === 'free') {
      // Basic check
    }

    // Fetch last 30 days logs
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { data: logs } = await supabase
      .from("food_logs")
      .select("food_name, calories")
      .eq("user_id", userId)
      .gte("logged_at", thirtyDaysAgo.toISOString())
      .limit(50); // limit to avoid massive context length

    // Call Vertex AI wrapper
    const planJson = await generatePersonalizedMealPlan(profile, logs || []);

    // Create a start date for this plan (e.g., this coming Monday)
    const weekStart = new Date();
    weekStart.setHours(0, 0, 0, 0);

    // Save plan to Supabase
    const { data: inserted, error: insertErr } = await supabase
      .from("meal_plans")
      .insert({
        user_id: userId,
        week_start: weekStart.toISOString().split("T")[0],
        plan_json: planJson,
        generated_by: "vertex-ai"
      })
      .select()
      .single();

    if (insertErr) throw insertErr;

    return NextResponse.json(inserted);
  } catch (error: any) {
    console.error("Meal Plan Gen Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    
    if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });

    const supabase = createClient();

    // Get latest active plan
    const { data, error } = await supabase
      .from("meal_plans")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (error && error.code !== "PGRST116") throw error; // PGRST116 = no rows returned

    return NextResponse.json({ plan: data || null });
  } catch (error: any) {
    console.error("Meal Plan Get Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
