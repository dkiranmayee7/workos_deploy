import { NextRequest, NextResponse } from "next/server";
import { getAIHint } from "@/lib/ai/openai";

export async function POST(req: NextRequest) {
  try {
    const { problemTitle, problemDescription, userCode, language } = await req.json();

    if (!problemTitle || !problemDescription) {
      return NextResponse.json({ error: "Missing problem details" }, { status: 400 });
    }

    const hint = await getAIHint(problemTitle, problemDescription, userCode || "", language || "javascript");

    return NextResponse.json({ hint });
  } catch (error) {
    console.error("AI Hint error:", error);
    return NextResponse.json({ error: "Failed to generate hint" }, { status: 500 });
  }
}
