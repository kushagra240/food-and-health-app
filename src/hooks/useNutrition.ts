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
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNutrition();
  }, [user]);

  return { data, loading, refetch: fetchNutrition };
}
