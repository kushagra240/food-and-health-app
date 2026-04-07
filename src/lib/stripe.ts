import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-06-20",
  typescript: true,
});

export const STRIPE_PLANS = {
  FREE: "free",
  PRO: "pro",
  FAMILY: "family",
} as const;

export const PLAN_PRICES = {
  pro: "price_pro_placeholder",
  family: "price_family_placeholder",
};
