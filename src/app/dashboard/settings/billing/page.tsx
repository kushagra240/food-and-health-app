"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { CreditCard, Check, Zap, Users, Loader2 } from "lucide-react";

export default function BillingPage() {
  const { user } = useUser();
  const [currentPlan, setCurrentPlan] = useState("free");
  const [loadingPlan, setLoadingPlan] = useState(true);
  const [upgrading, setUpgrading] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      if (!user) return;
      const res = await fetch(`/api/user/profile?userId=${user.id}`);
      const data = await res.json();
      setCurrentPlan(data.profile?.stripe_plan || "free");
      setLoadingPlan(false);
    }
    fetchProfile();
  }, [user]);

  const handleUpgrade = async (plan: string, priceId: string) => {
    if (!user) return;
    setUpgrading(plan);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, plan, priceId }),
      });
      const data = await res.json();
      if (data.url) window.location.assign(data.url);
    } catch (e) {
      console.error(e);
      alert("Billing error.");
    }
    setUpgrading(null);
  };

  const plans = [
    {
      name: "Free",
      price: "₹0",
      description: "Basic nutrition tracking",
      features: ["10 logs per day", "Basic calorie tracking", "1 meal plan per month"],
      color: "bg-slate-100 text-slate-600",
      slug: "free",
    },
    {
      name: "Pro",
      price: "₹299",
      description: "Advanced AI-powered habits",
      features: ["Unlimited logs", "Weekly AI meal plans", "Restaurant finder", "AI Vision analyze"],
      color: "bg-emerald-600 text-white shadow-emerald-200/50",
      slug: "pro",
      priceId: "price_pro_placeholder",
    },
    {
      name: "Family",
      price: "₹599",
      description: "Health for everyone",
      features: ["Everything in Pro", "Up to 5 family accounts", "Group nutrition stats"],
      color: "bg-indigo-600 text-white shadow-indigo-200/50",
      slug: "family",
      priceId: "price_family_placeholder",
    },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto min-h-screen">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black text-slate-900 mb-2">Upgrade NutriAI</h1>
        <p className="text-slate-500 font-medium text-lg">Unlock the full power of health-focused intelligence.</p>
      </div>

      {loadingPlan ? (
          <div className="flex justify-center p-12 text-slate-400">Checking subscription status...</div>
      ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {plans.map((plan) => (
              <div key={plan.name} className={`rounded-[2.5rem] p-8 border border-slate-100 bg-white shadow-xl relative flex flex-col hover:scale-105 transition-transform duration-500`}>
                {currentPlan === plan.slug && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                    Your current plan
                  </span>
                )}
                
                <div className="mb-8">
                  {plan.slug === 'pro' && <Zap className="w-8 h-8 text-amber-500 mb-4" />}
                  {plan.slug === 'family' && <Users className="w-8 h-8 text-indigo-500 mb-4" />}
                  <h2 className="text-2xl font-black text-slate-800">{plan.name}</h2>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                    <span className="text-slate-500 font-bold">/ month</span>
                  </div>
                  <p className="text-slate-500 mt-4 text-sm font-medium">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-slate-600 text-sm font-bold">
                      <div className="bg-emerald-100 p-1 rounded-full"><Check className="w-3 h-3 text-emerald-600" /></div>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  disabled={currentPlan === plan.slug || upgrading !== null}
                  onClick={() => plan.priceId && handleUpgrade(plan.slug, plan.priceId)}
                  className={`w-full py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 ${
                    currentPlan === plan.slug 
                      ? "bg-slate-50 text-slate-400 cursor-not-allowed" 
                      : plan.color + " shadow-lg hover:brightness-110"
                  }`}
                >
                  {upgrading === plan.slug ? <Loader2 className="w-5 h-5 animate-spin" /> : <CreditCard className="w-5 h-5" />}
                  {currentPlan === plan.slug ? "Subscribed" : "Choose " + plan.name}
                </button>
              </div>
            ))}
          </div>
      )}
    </div>
  );
}
