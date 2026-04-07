import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import Stripe from "stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = headers().get("Stripe-Signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  const supabase = createClient();
  const session = event.data.object as Stripe.Checkout.Session;

  if (event.type === "checkout.session.completed" || event.type === "customer.subscription.updated") {
    const userId = session.metadata?.userId || (await stripe.customers.retrieve(session.customer as string) as Stripe.Customer).metadata.userId;
    const plan = session.metadata?.plan || (event.data.object as any).plan?.nickname?.toLowerCase() || 'pro';

    if (userId) {
      await supabase
        .from("users_profile")
        .update({ stripe_plan: plan })
        .eq("id", userId);
    }
  }

  if (event.type === "customer.subscription.deleted") {
    const userId = (await stripe.customers.retrieve(session.customer as string) as Stripe.Customer).metadata.userId;
    if (userId) {
      await supabase
          .from("users_profile")
          .update({ stripe_plan: "free" })
          .eq("id", userId);
    }
  }

  return new NextResponse(null, { status: 200 });
}
