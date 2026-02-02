import { NextRequest, NextResponse } from "next/server";
import { getPersonalizedRecommendations, getDailyChallenge } from "@/lib/ai/gemini";

export async function POST(req: NextRequest) {
  try {
    const { solvedProblems, totalProblems, type } = await req.json();

    if (type === "daily") {
      const solvedIds = solvedProblems.map((p: any) => p.id);
      const result = await getDailyChallenge(solvedIds, totalProblems);
      return NextResponse.json(result);
    }

    const recommendations = await getPersonalizedRecommendations(
      solvedProblems || [],
      totalProblems || []
    );

    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error("AI Recommendations error:", error);
    return NextResponse.json({ error: "Failed to get recommendations" }, { status: 500 });
  }
}
