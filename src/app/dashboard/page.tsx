"use client";

import { useNutrition } from "@/hooks/useNutrition";
import NutritionRing from "@/components/nutrition-ring/NutritionRing";
import { Plus, Coffee, ChartBar } from "lucide-react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";

export default function DashboardPage() {
  const { user } = useUser();
  const { data, loading } = useNutrition();

  if (loading || !data) {
    return <div className="p-8 animate-pulse text-slate-400">Loading dashboard...</div>;
  }

  const { summary, target } = data;
  
  // Calculate macros assuming standard target percentages (e.g. 50% carbs, 30% protein, 20% fat)
  const targetCarbs = Math.round((target * 0.5) / 4);
  const targetProtein = Math.round((target * 0.3) / 4);
  const targetFat = Math.round((target * 0.2) / 9);

  return (
    <div className="p-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Hello, {user?.firstName || "there"}!</h1>
          <p className="text-slate-500">Here's your nutritional summary for today.</p>
        </div>
        <Link href="/dashboard/log" className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-full font-semibold flex items-center transition-colors shadow-sm">
          <Plus className="w-5 h-5 mr-2" />
          Log Food
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
        <div className="md:col-span-5 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-slate-700 mb-6 w-full text-left">Daily Calories</h2>
          <NutritionRing 
            progress={summary.calories / target} 
            color="text-emerald-500" 
            size={220} 
            strokeWidth={16}
            value={summary.calories}
            label={`/ ${target} kcal`}
            max={target}
          />
          <div className="mt-6 text-slate-500 font-medium">
            <span className="text-emerald-600 font-bold">{Math.max(0, target - summary.calories)}</span> kcal remaining
          </div>
        </div>

        <div className="md:col-span-7 grid grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
            <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Protein</h3>
            <NutritionRing 
              progress={summary.protein_g / targetProtein} 
              color="text-blue-500" 
              size={120} 
              strokeWidth={10}
              value={`${Math.round(summary.protein_g)}g`}
              label="consumed"
            />
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
            <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Carbs</h3>
            <NutritionRing 
              progress={summary.carbs_g / targetCarbs} 
              color="text-orange-500" 
              size={120} 
              strokeWidth={10}
              value={`${Math.round(summary.carbs_g)}g`}
              label="consumed"
            />
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center col-span-2 lg:col-span-1">
            <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Fat</h3>
            <NutritionRing 
              progress={summary.fat_g / targetFat} 
              color="text-yellow-500" 
              size={120} 
              strokeWidth={10}
              value={`${Math.round(summary.fat_g)}g`}
              label="consumed"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-xl font-bold text-slate-800 flex items-center">
            <Coffee className="w-5 h-5 mr-2 text-emerald-600" /> Today's Log
          </h2>
        </div>
        <div className="p-6">
          {summary.logs.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              No food logged yet today. <Link href="/dashboard/log" className="text-emerald-500 hover:underline">Log something amazing!</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {summary.logs.map((log: any, i: number) => (
                <div key={i} className="flex justify-between items-center p-4 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors">
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg capitalize">{log.food_name}</h4>
                    <div className="text-sm text-slate-500 space-x-3 mt-1">
                      <span className="text-blue-600/80 font-medium">{log.protein_g}g P</span>
                      <span className="text-orange-600/80 font-medium">{log.carbs_g}g C</span>
                      <span className="text-yellow-600/80 font-medium">{log.fat_g}g F</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-xl text-emerald-700">{log.calories}</span>
                    <span className="text-xs text-slate-500 block uppercase font-semibold">kcal</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
