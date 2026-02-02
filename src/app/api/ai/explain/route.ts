import { NextRequest, NextResponse } from "next/server";
import { explainApproach } from "@/lib/ai/gemini";

export async function POST(req: NextRequest) {
  try {
    const { problemTitle, problemDescription, constraints } = await req.json();

    if (!problemTitle || !problemDescription) {
      return NextResponse.json({ error: "Missing problem details" }, { status: 400 });
    }

    const explanation = await explainApproach(problemTitle, problemDescription, constraints || "");

    return NextResponse.json({ explanation });
  } catch (error) {
    console.error("AI Explain error:", error);
    return NextResponse.json({ error: "Failed to explain approach" }, { status: 500 });
  }
}
