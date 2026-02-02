import { NextRequest, NextResponse } from "next/server";
import { analyzeComplexity } from "@/lib/ai/gemini";

export async function POST(req: NextRequest) {
  try {
    const { userCode, language } = await req.json();

    if (!userCode) {
      return NextResponse.json({ error: "No code provided" }, { status: 400 });
    }

    const analysis = await analyzeComplexity(userCode, language || "javascript");

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("AI Complexity error:", error);
    return NextResponse.json({ error: "Failed to analyze complexity" }, { status: 500 });
  }
}
