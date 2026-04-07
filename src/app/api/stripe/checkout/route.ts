import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { userId, plan, priceId } = await req.json();

    if (!userId || !plan) {
      return NextResponse.json({ error: "Missing required info" }, { status: 400 });
    }

    const supabase = createClient();
    const { data: profile } = await supabase
      .from("users_profile")
      .select("stripe_customer_id, id")
      .eq("id", userId)
      .single();

    let customerId = profile?.stripe_customer_id;

    if (!customerId) {
        // Create a new customer in Stripe if they don't have one
        const customer = await stripe.customers.create({
            metadata: { userId },
        });
        customerId = customer.id;
        
        // Update profile with customer ID
        await supabase.from("users_profile").update({ stripe_customer_id: customerId }).eq("id", userId);
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${req.headers.get("origin")}/dashboard?success=true`,
      cancel_url: `${req.headers.get("origin")}/settings/billing?canceled=true`,
      metadata: {
        userId,
        plan,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
