import RestaurantMap from "@/components/restaurant-map/RestaurantMap";
import { Navigation } from "lucide-react";

export default function RestaurantsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2 flex items-center gap-3">
          <div className="bg-emerald-100 p-3 rounded-2xl shadow-sm">
            <Navigation className="w-8 h-8 text-emerald-600" />
          </div>
          Restaurant Finder
        </h1>
        <p className="text-lg text-slate-500 font-medium">Discover nutritious dining options tailored to your dietary goals in your immediate vicinity.</p>
      </div>

      <RestaurantMap />
    </div>
  );
}
