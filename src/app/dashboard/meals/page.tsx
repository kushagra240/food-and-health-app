"use client";

import { useMealPlan } from "@/hooks/useMealPlan";
import { Loader2, Calendar, Utensils, Zap, Sparkles } from "lucide-react";

export default function MealsPage() {
  const { plan, loading, generating, generatePlan } = useMealPlan();

  if (loading) {
    return <div className="p-8 animate-pulse text-slate-400">Loading meals...</div>;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1 flex items-center">
            <Sparkles className="w-8 h-8 mr-2 text-emerald-500" /> AI Meal Planner
          </h1>
          <p className="text-slate-500">Your personalized 7-day culinary roadmap powered by Vertex AI.</p>
        </div>
        
        <button
          onClick={generatePlan}
          disabled={generating}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center transition-colors shadow-sm focus:ring-4 focus:ring-indigo-100 disabled:opacity-75 disabled:cursor-wait shrink-0 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          {generating ? <Loader2 className="w-5 h-5 mr-3 animate-spin" /> : <Zap className="w-5 h-5 mr-2" />}
          {generating ? "Generating Plan..." : "Generate New Plan"}
        </button>
      </div>

      {!plan ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center shadow-sm">
          <Utensils className="w-16 h-16 mx-auto text-slate-200 mb-4" />
          <h3 className="text-2xl font-bold text-slate-800 mb-2">No Active Meal Plan</h3>
          <p className="text-slate-500 max-w-md mx-auto mb-8">
            Click the generate button above and our Vertex AI engine will build a tailored 7-day plan mapping exactly to your goals and dietary restrictions.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 flex items-center text-indigo-800 font-medium shadow-sm">
            <Calendar className="w-5 h-5 mr-3 text-indigo-600" />
            Plan formulated on {new Date(plan.created_at || plan.week_start).toLocaleDateString()}
          </div>
          
          <div className="space-y-12">
            {(plan.plan_json as any[])?.map((dayPlan: any, i: number) => (
              <div key={i} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="bg-slate-50/80 px-8 py-5 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-800">{dayPlan.day}</h2>
                  <div className="text-sm font-semibold text-slate-400 tracking-widest uppercase">Day {i + 1}</div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
                  {["breakfast", "lunch", "dinner", "snacks"].map((mealType) => (
                    <div key={mealType} className="p-8 hover:bg-slate-50/50 transition-colors">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-6 flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2" />
                        {mealType}
                      </h4>
                      <ul className="space-y-5">
                        {dayPlan[mealType]?.map((item: any, idx: number) => (
                          <li key={idx}>
                            <h5 className="font-semibold text-slate-800 leading-snug">{item.name}</h5>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-sm font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded text-amber-600">
                                {item.calories} kcal
                              </span>
                              {item.recipe_link && (
                                <a href={item.recipe_link} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 hover:underline">
                                  Recipe &rarr;
                                </a>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
