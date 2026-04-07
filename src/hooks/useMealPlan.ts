"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";

export function useMealPlan() {
  const { user } = useUser();
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const fetchPlan = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/meals/plan?userId=${user.id}`);
      if (res.ok) {
        const json = await res.json();
        setPlan(json.plan);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const generatePlan = async () => {
    if (!user) return;
    setGenerating(true);
    try {
      const res = await fetch(`/api/meals/plan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id })
      });
      if (res.ok) {
        const generated = await res.json();
        setPlan(generated);
      } else {
        alert("Failed to generate plan");
      }
    } catch (e) {
      console.error(e);
      alert("Error generating plan");
    }
    setGenerating(false);
  };

  useEffect(() => {
    fetchPlan();
  }, [user]);

  return { plan, loading, generating, fetchPlan, generatePlan };
}
