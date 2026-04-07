import { NextResponse } from "next/server";
import { resend, EMAIL_FROM } from "@/lib/resend";
import { WeeklyDigestEmail } from "@/components/emails/WeeklyDigestEmail";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const supabase = createClient();
    
    // In a real scenario, this would be a CRON job that iterates through all users.
    // For now, we allow triggering for a specific user via the request body.
    const { userId, email, firstName } = await req.json();

    if (!userId || !email) {
      return NextResponse.json({ error: "Missing identity" }, { status: 400 });
    }

    // Get stats from the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const { data: logs } = await supabase
      .from("food_logs")
      .select("food_name, calories")
      .eq("user_id", userId)
      .gte("logged_at", sevenDaysAgo.toISOString());

    const { data: streakData } = await supabase
      .from("streaks")
      .select("current_streak")
      .eq("user_id", userId)
      .single();

    const totalCalories = logs?.reduce((acc, log) => acc + (log.calories || 0), 0) || 0;
    const topFoods = Array.from(new Set(logs?.map(l => l.food_name))).slice(0, 3);

    await resend.emails.send({
      from: EMAIL_FROM,
      to: email,
      subject: "Your Weekly NutriAI Digest",
      react: WeeklyDigestEmail({
        firstName: firstName || "User",
        totalCalories,
        streak: streakData?.current_streak || 0,
        topFoods: topFoods.length > 0 ? topFoods : ["No logs yet this week"],
      }),
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Digest email failed:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
