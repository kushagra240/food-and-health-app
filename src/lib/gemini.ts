import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "dummy",
});

export async function analyzeFoodImageBase64(base64Image: string, mimeType: string) {
  const prompt = "Analyze this food image. Return JSON: {food_name, calories, protein_g, carbs_g, fat_g, fiber_g, confidence_score, portion_estimate}";

  // Enforce structured output via json schema
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          { text: prompt },
          { inlineData: { data: base64Image, mimeType: mimeType } }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          food_name: { type: Type.STRING },
          calories: { type: Type.INTEGER },
          protein_g: { type: Type.NUMBER },
          carbs_g: { type: Type.NUMBER },
          fat_g: { type: Type.NUMBER },
          fiber_g: { type: Type.NUMBER },
          confidence_score: { type: Type.NUMBER },
          portion_estimate: { type: Type.STRING },
        },
        required: ["food_name", "calories", "protein_g", "carbs_g", "fat_g", "fiber_g", "confidence_score", "portion_estimate"]
      }
    }
  });

  if (!response.text) throw new Error("No response from Gemini");
  return JSON.parse(response.text);
}
