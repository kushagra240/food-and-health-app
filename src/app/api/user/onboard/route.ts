import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { resend, EMAIL_FROM } from "@/lib/resend";
import { WelcomeEmail } from "@/components/emails/WelcomeEmail";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, dietaryRestrictions, healthGoals, allergies, dailyCalorieTarget } = body;

    const supabase = createClient();

    const { error } = await supabase.from("users_profile").upsert({
      id: userId,
      dietary_restrictions: dietaryRestrictions,
      health_goals: healthGoals,
      allergies: allergies,
      daily_calorie_target: dailyCalorieTarget,
      onboarding_complete: true,
    });

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Trigger Welcome Email
    try {
        await resend.emails.send({
            from: EMAIL_FROM,
            to: (await req.json()).email || "user@example.com", // In real apps, get from Clerk
            subject: "Welcome to NutriAI!",
            react: WelcomeEmail({ firstName: "" })
        });
    } catch (e) {
        console.error("Email trigger failed:", e);
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("API error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
