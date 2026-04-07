import { NextResponse } from "next/server";
import { analyzeFoodImageBase64 } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { base64Image, mimeType } = await req.json();

    if (!base64Image || !mimeType) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Call our Gemini wrapping function
    const analysis = await analyzeFoodImageBase64(base64Image, mimeType);
    
    return NextResponse.json(analysis);
  } catch (error: any) {
    console.error("Gemini Vision Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
