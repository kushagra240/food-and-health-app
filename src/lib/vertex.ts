import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  // In a real Google Cloud Vertex AI integration, we'd use Vertex Auth here.
  // For the hackathon context using @google/genai, this will use Gemini API 
  // backing Vertex Pro logic.
  apiKey: process.env.GEMINI_API_KEY || "dummy",
});

export async function generatePersonalizedMealPlan(profile: any, logs: any[]) {
  const prompt = `
    You are an expert nutritionist AI.
    Generate a 7-day meal plan based on the following user profile and past logs.
    
    User Profile:
    - Dietary Restrictions: ${profile?.dietary_restrictions?.join(", ")}
    - Health Goals: ${profile?.health_goals?.join(", ")}
    - Allergies: ${profile?.allergies?.join(", ")}
    - Daily Calorie Target: ${profile?.daily_calorie_target}

    Past logs contexts: ${JSON.stringify(logs.slice(0, 10))}
    
    Return a 7 day JSON structure. Wait strictly for the exact schema required. 
    Each day must have a 'day' (string, e.g. "Monday"), and arrays for 'breakfast', 'lunch', 'dinner', and 'snacks'.
    Each item must include 'name' (string), 'calories' (integer), and 'recipe_link' (string).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.STRING },
            breakfast: { 
              type: Type.ARRAY, 
              items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, calories: { type: Type.INTEGER }, recipe_link: { type: Type.STRING } } } 
            },
            lunch: { 
                type: Type.ARRAY, 
                items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, calories: { type: Type.INTEGER }, recipe_link: { type: Type.STRING } } } 
            },
            dinner: { 
                type: Type.ARRAY, 
                items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, calories: { type: Type.INTEGER }, recipe_link: { type: Type.STRING } } } 
            },
            snacks: { 
                type: Type.ARRAY, 
                items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, calories: { type: Type.INTEGER }, recipe_link: { type: Type.STRING } } } 
            }
          },
          required: ["day", "breakfast", "lunch", "dinner", "snacks"]
        }
      }
    }
  });

  if (!response.text) throw new Error("Vertex generation failed.");
  return JSON.parse(response.text);
}
