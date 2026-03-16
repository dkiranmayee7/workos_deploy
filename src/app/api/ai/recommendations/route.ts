import { NextRequest, NextResponse } from "next/server";
import { getPersonalizedRecommendations, getDailyChallenge } from "@/lib/ai/openai";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { type } = await req.json();

    // Get actual user data from database for accurate recommendations
    const sessionUser = await getCurrentUser();

    // Fetch all problems
    const allProblems = await prisma.problem.findMany({
      select: {
        id: true,
        title: true,
        difficulty: true,
        tags: true,
      },
    });

    // Get user's solved problems and skill level from database
    let solvedProblemIds: string[] = [];
    let userSkillLevel: string | null = null;

    if (sessionUser) {
      // Get user's skill level from database
      const userData = await prisma.user.findUnique({
        where: { id: sessionUser.userId },
        select: { skillLevel: true },
      });
      userSkillLevel = userData?.skillLevel || null;

      // Get solved problems from submissions
      const submissions = await prisma.submission.findMany({
        where: {
          userId: sessionUser.userId,
          status: "ACCEPTED",
        },
        select: {
          problemId: true,
        },
        distinct: ["problemId"],
      });
      solvedProblemIds = submissions.map((s) => s.problemId);
    }

    const solvedProblems = allProblems.filter((p) => solvedProblemIds.includes(p.id));
    const totalProblems = allProblems;

    if (type === "daily") {
      const result = await getDailyChallenge(solvedProblemIds, totalProblems);
      return NextResponse.json(result);
    }

    const recommendations = await getPersonalizedRecommendations(
      solvedProblems,
      totalProblems,
      userSkillLevel
    );

    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error("AI Recommendations error:", error);
    return NextResponse.json({ error: "Failed to get recommendations" }, { status: 500 });
  }
}
