import { Client, Language, PlaceData, PlaceType1 } from "@googlemaps/google-maps-services-js";

const client = new Client({});

export async function findHealthyRestaurants(lat: number, lng: number, diet: string[]) {
  try {
    const key = process.env.GOOGLE_MAPS_API_KEY || "";
    
    // Using Place Search to find "healthy" or specific dietary restaurants nearby
    const keywords = diet.length > 0 ? diet.join(" ") + " healthy restaurant" : "healthy restaurant";

    const response = await client.placesNearby({
      params: {
        location: { lat, lng },
        radius: 5000, // 5km radius
        keyword: keywords,
        type: PlaceType1.restaurant,
        key: key,
        language: Language.en,
      },
      timeout: 5000,
    });

    return response.data.results.map((place: Partial<PlaceData>) => ({
      name: place.name,
      address: place.vicinity,
      rating: place.rating,
      place_id: place.place_id,
      types: place.types,
      location: place.geometry?.location,
      photo_reference: place.photos?.[0]?.photo_reference,
    }));
  } catch (error) {
    console.error("Google Maps API error:", error);
    throw error;
  }
}
