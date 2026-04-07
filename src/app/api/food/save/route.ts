import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { userId, data, source } = await req.json();

    const supabase = createClient();

    // Since we're using mock vectors for embeddings because pgvector needs embedding text, 
    // we'll insert the row without embedding for now, or you'd generate embeddings with Vertex/OpenAI.
    // For this prototype, we'll insert null for embedding.
    const { error } = await supabase.from("food_logs").insert({
      user_id: userId,
      food_name: data.food_name,
      calories: data.calories,
      protein_g: data.protein_g,
      carbs_g: data.carbs_g,
      fat_g: data.fat_g,
      fiber_g: data.fiber_g,
      source: source || 'manual',
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Save Food Log Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
