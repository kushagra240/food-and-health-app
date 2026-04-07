"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";

export default function Onboarding() {
  const { user } = useUser();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    dietaryRestrictions: [] as string[],
    healthGoals: [] as string[],
    allergies: [] as string[],
    dailyCalorieTarget: 2000,
  });

  const dietaryOptions = ["Vegan", "Vegetarian", "Keto", "Paleo", "Gluten-Free", "Dairy-Free"];
  const goalOptions = ["Weight Loss", "Muscle Gain", "Maintenance", "General Health", "More Energy"];
  const allergyOptions = ["Nuts", "Shellfish", "Eggs", "Soy", "Wheat"];

  const handleToggle = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => {
      const current = prev[field] as string[];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter((item) => item !== value) };
      } else {
        return { ...prev, [field]: [...current, value] };
      }
    });
  };

  const submitOnboarding = async () => {
    if (!user) return;
    setLoading(true);
    
    try {
      const res = await fetch("/api/user/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          ...formData
        }),
      });

      if (res.ok) {
        router.push("/dashboard/insights");
      } else {
        alert("Failed to save profile.");
      }
    } catch (e) {
      console.error(e);
      alert("An error occurred");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white shadow-xl rounded-2xl p-8 border border-slate-100">
        
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome to NutriAI</h1>
            <p className="text-slate-500 mb-8">Let's personalize your experience. What are your dietary restrictions?</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {dietaryOptions.map(option => (
                <button
                  key={option}
                  onClick={() => handleToggle("dietaryRestrictions", option)}
                  className={`p-4 rounded-xl border text-left font-medium transition-all ${
                    formData.dietaryRestrictions.includes(option)
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 hover:border-emerald-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setStep(2)}
              className="w-full bg-slate-900 text-white font-semibold py-4 rounded-xl hover:bg-slate-800 transition-colors"
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Health Goals</h1>
            <p className="text-slate-500 mb-8">What are you looking to achieve?</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {goalOptions.map(option => (
                <button
                  key={option}
                  onClick={() => handleToggle("healthGoals", option)}
                  className={`p-4 rounded-xl border text-left font-medium transition-all ${
                    formData.healthGoals.includes(option)
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 hover:border-emerald-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setStep(1)}
                className="w-1/3 bg-slate-100 text-slate-700 font-semibold py-4 rounded-xl hover:bg-slate-200 transition-colors"
              >
                Back
              </button>
              <button 
                onClick={() => setStep(3)}
                className="w-2/3 bg-slate-900 text-white font-semibold py-4 rounded-xl hover:bg-slate-800 transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Allergies & Targets</h1>
            <p className="text-slate-500 mb-8">Any allergies we should know about?</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {allergyOptions.map(option => (
                <button
                  key={option}
                  onClick={() => handleToggle("allergies", option)}
                  className={`p-4 rounded-xl border text-left font-medium transition-all ${
                    formData.allergies.includes(option)
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 hover:border-emerald-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="mb-8">
              <label className="block text-slate-700 font-semibold mb-2">Daily Calorie Target</label>
              <input 
                type="number" 
                value={formData.dailyCalorieTarget}
                onChange={e => setFormData({...formData, dailyCalorieTarget: parseInt(e.target.value) || 2000})}
                className="w-full border border-slate-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="2000"
              />
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setStep(2)}
                className="w-1/3 bg-slate-100 text-slate-700 font-semibold py-4 rounded-xl hover:bg-slate-200 transition-colors"
              >
                Back
              </button>
              <button 
                onClick={submitOnboarding}
                disabled={loading}
                className="w-2/3 bg-emerald-600 text-white font-semibold py-4 rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-50"
              >
                {loading ? "Saving..." : "Complete Setup"}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
