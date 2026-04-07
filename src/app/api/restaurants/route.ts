import { NextResponse } from "next/server";
import { findHealthyRestaurants } from "@/lib/maps";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const lat = parseFloat(searchParams.get("lat") || "0");
    const lng = parseFloat(searchParams.get("lng") || "0");
    const diet = searchParams.get("diet")?.split(",") || [];

    if (!lat || !lng) {
      return NextResponse.json({ error: "Missing latitude/longitude" }, { status: 400 });
    }

    const restaurants = await findHealthyRestaurants(lat, lng, diet);

    return NextResponse.json({ restaurants });
  } catch (error: any) {
    console.error("Restaurants API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
