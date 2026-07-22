import FoodLogger from "@/components/food-logger/FoodLogger";

export default function LogPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Log Your Meal</h1>
        <p className="text-slate-500">Snap a photo of your food and let NutriAI do the heavy lifting.</p>
      </div>

      <FoodLogger />
    </div>
  );
}
