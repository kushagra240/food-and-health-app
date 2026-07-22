"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";

export function useNutrition() {
  const { user } = useUser();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchNutrition = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/food/daily?userId=${user.id}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      } else {
        setData({ summary: { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0, fiber_g: 0, logs: [] }, target: 2000 });
      }
    } catch (e) {
      console.error(e);
      setData({ summary: { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0, fiber_g: 0, logs: [] }, target: 2000 });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNutrition();
  }, [user]);

  return { data, loading, refetch: fetchNutrition };
}
