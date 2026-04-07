"use client";

import { useState, useRef } from "react";
import { Camera, Upload, CheckCircle2, Loader2, Search } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function FoodLogger() {
  const { user } = useUser();
  const router = useRouter();
  
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    setSearching(true);
    try {
      const res = await fetch(`/api/food/search?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      setSearchResults(data.results || []);
    } catch (e) {
      console.error(e);
    }
    setSearching(false);
  };

  const handleSelectSearchResult = (result: any) => {
    setImagePreview("https://ui.shadcn.com/placeholder.svg"); // Dummy image for manually searched
    setAnalysis({
      ...result,
      confidence_score: 1,
      portion_estimate: "1 serving"
    });
  };

  const handleImageCapture = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Raw = event.target?.result as string;
      setImagePreview(base64Raw);
      
      const base64Data = base64Raw.split(",")[1]; // strip data:image/jpeg;base64,
      const mimeType = file.type;

      try {
        const res = await fetch("/api/food/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ base64Image: base64Data, mimeType })
        });
        
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        
        setAnalysis(data);
      } catch (err: any) {
        alert("Failed to analyze image: " + err.message);
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!user || !analysis) return;
    setLoading(true);
    try {
      const res = await fetch("/api/food/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, data: analysis, source: "ai" })
      });
      if (!res.ok) throw new Error("Failed to save log");
      router.push("/dashboard");
    } catch (err: any) {
      alert(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {!imagePreview ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-emerald-200 rounded-2xl hover:bg-emerald-50 hover:border-emerald-400 transition-all group"
          >
            <div className="bg-emerald-100 p-4 rounded-full group-hover:scale-110 transition-transform">
              <Camera className="w-8 h-8 text-emerald-600" />
            </div>
            <span className="mt-4 font-semibold text-emerald-900">Snap a Photo</span>
            <span className="text-sm text-emerald-600 mt-1">Take a picture of your meal</span>
          </button>
          
          <div className="flex flex-col justify-center space-y-4 relative">
            <div className="relative">
              <Search className={`absolute left-3 top-3.5 h-5 w-5 ${searching ? 'text-emerald-500 animate-pulse' : 'text-slate-400'}`} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Or search manually..." 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 z-10 relative"
              />
            </div>
            
            {searchResults.length > 0 && (
              <div className="absolute top-14 left-0 right-0 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden z-20 max-h-60 overflow-y-auto">
                {searchResults.map((res, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectSearchResult(res)}
                    className="w-full text-left px-4 py-3 hover:bg-emerald-50 text-slate-700 flex justify-between items-center transition-colors border-b border-slate-50 last:border-none"
                  >
                    <span className="font-medium">{res.food_name}</span>
                    <span className="text-sm text-emerald-600 font-semibold">{res.calories} kcal</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <input 
            type="file" 
            accept="image/*" 
            capture="environment"
            ref={fileInputRef} 
            onChange={handleImageCapture} 
            className="hidden" 
          />
        </div>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <div className="flex gap-4 items-start">
            <img src={imagePreview} className="w-24 h-24 object-cover rounded-xl" alt="Meal preview" />
            <div className="flex-1">
              {loading && !analysis ? (
                <div className="flex items-center text-emerald-600 font-medium h-full">
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing your meal... Let AI do the magic.
                </div>
              ) : analysis && (
                <div>
                  <label htmlFor="food-name" className="sr-only">Food Name</label>
                  <input 
                    id="food-name"
                    className="text-2xl font-bold bg-transparent border-b border-transparent hover:border-slate-300 focus:outline-none focus:border-emerald-500 w-full mb-1"
                    value={analysis.food_name} 
                    onChange={e => setAnalysis({...analysis, food_name: e.target.value})}
                  />
                  <div className="text-sm text-slate-500 flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-1 text-emerald-500" />
                    {analysis.portion_estimate} • AI Confidence: {(analysis.confidence_score * 100).toFixed(0)}%
                  </div>
                </div>
              )}
            </div>
          </div>

          {analysis && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Calories", key: "calories", suffix: "kcal", color: "bg-orange-50 text-orange-700" },
                { label: "Protein", key: "protein_g", suffix: "g", color: "bg-blue-50 text-blue-700" },
                { label: "Carbs", key: "carbs_g", suffix: "g", color: "bg-emerald-50 text-emerald-700" },
                { label: "Fat", key: "fat_g", suffix: "g", color: "bg-yellow-50 text-yellow-700" },
              ].map(macro => (
                <div key={macro.key} className={`p-4 rounded-xl ${macro.color}`}>
                  <label htmlFor={`macro-${macro.key}`} className="text-xs font-semibold uppercase tracking-wider opacity-70 mb-1 block">
                    {macro.label}
                  </label>
                  <div className="flex items-baseline">
                    <input 
                      id={`macro-${macro.key}`}
                      type="number"
                      aria-label={`${macro.label} value in ${macro.suffix}`}
                      className="bg-transparent font-bold text-2xl w-full focus:outline-none focus:bg-white/50 rounded"
                      value={analysis[macro.key]}
                      onChange={e => setAnalysis({...analysis, [macro.key]: parseFloat(e.target.value) || 0})}
                    />
                    <span className="ml-1 opacity-80" aria-hidden="true">{macro.suffix}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {analysis && (
            <div className="flex gap-3 pt-4 border-t border-slate-100">
              <button 
                onClick={() => { setImagePreview(null); setAnalysis(null); }}
                className="flex-1 py-3 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                disabled={loading}
                className="flex-1 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center disabled:opacity-50"
              >
                {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Save Log
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
