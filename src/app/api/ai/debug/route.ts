import { NextRequest, NextResponse } from "next/server";
import { debugCode } from "@/lib/ai/openai";

export async function POST(req: NextRequest) {
  try {
    const { userCode, language, error } = await req.json();

    if (!userCode || !error) {
      return NextResponse.json({ error: "Missing code or error message" }, { status: 400 });
    }

    const debugHelp = await debugCode(userCode, language || "javascript", error);

    return NextResponse.json({ debugHelp });
  } catch (error) {
    console.error("AI Debug error:", error);
    return NextResponse.json({ error: "Failed to debug code" }, { status: 500 });
  }
}
