"use client";

import { useEffect, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { MapPin, Star, Navigation } from "lucide-react";

interface Restaurant {
  name: string;
  address: string;
  rating: number;
  location: { lat: number; lng: number };
}

export default function RestaurantMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    // 1. Get user location
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });

        setLoading(true);
        try {
          const res = await fetch(`/api/restaurants?lat=${latitude}&lng=${longitude}&diet=healthy,vegan,protein`);
          const data = await res.json();
          setRestaurants(data.restaurants || []);
          
          // 2. Load map
          const loader = new Loader({
            apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
            version: "weekly",
            libraries: ["places"],
          });

          const { Map } = await loader.importLibrary("maps");
          const { Marker } = await loader.importLibrary("marker");

          const map = new Map(mapRef.current!, {
            center: { lat: latitude, lng: longitude },
            zoom: 14,
            styles: [
                {
                  "featureType": "poi.medical",
                  "stylers": [{ "visibility": "off" }]
                },
                {
                  "featureType": "poi.business",
                  "stylers": [{ "visibility": "simplified" }]
                }
              ]
          });

          // Add user location marker
          new Marker({
            position: { lat: latitude, lng: longitude },
            map,
            title: "Your Location",
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 10,
                fillColor: "#3b82f6",
                fillOpacity: 1,
                strokeWeight: 2,
                strokeColor: "#ffffff",
              },
          });

          // Add restaurant markers
          data.restaurants.forEach((restaurant: Restaurant) => {
            new Marker({
              position: restaurant.location,
              map,
              title: restaurant.name,
              label: {
                text: "🍴",
                fontSize: "14px",
              },
            });
          });
        } catch (e) {
          console.error("Error loading restaurants:", e);
        }
        setLoading(false);
      });
    }
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">
      <div className="lg:col-span-2 rounded-3xl overflow-hidden border border-slate-100 shadow-sm relative">
        <div ref={mapRef} className="w-full h-full" />
        {loading && (
          <div className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="w-6 h-6 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
              <span className="font-semibold text-slate-700">Locating healthy spots...</span>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 overflow-y-auto space-y-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-4">
          <Navigation className="w-5 h-5 text-emerald-500" /> Nearby Healthy Eateries
        </h2>
        {restaurants.length === 0 && !loading ? (
          <p className="text-slate-400 text-center py-12 italic">Grant location access to see nearby options.</p>
        ) : (
          restaurants.map((r, i) => (
            <div key={i} className="p-4 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">{r.name}</h3>
                <div className="flex items-center text-amber-500 bg-amber-50 px-2 py-0.5 rounded text-xs font-bold">
                  <Star className="w-3 h-3 mr-1 fill-amber-500" /> {r.rating}
                </div>
              </div>
              <p className="text-sm text-slate-500 flex items-center gap-1">
                <MapPin className="w-3 h-3 shrink-0" /> {r.address}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
