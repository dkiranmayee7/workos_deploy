import { NextRequest, NextResponse } from "next/server";
import { reviewCode } from "@/lib/ai/gemini";

export async function POST(req: NextRequest) {
  try {
    const { problemTitle, problemDescription, userCode, language } = await req.json();

    if (!problemTitle || !userCode) {
      return NextResponse.json({ error: "Missing problem or code" }, { status: 400 });
    }

    const review = await reviewCode(problemTitle, problemDescription || "", userCode, language || "javascript");

    return NextResponse.json({ review });
  } catch (error) {
    console.error("AI Review error:", error);
    return NextResponse.json({ error: "Failed to review code" }, { status: 500 });
  }
}
