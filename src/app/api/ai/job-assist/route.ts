import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import {
  analyzeJobMatch,
  getApplicationTips,
  analyzeSkillsGap,
  generateInterviewQuestions,
  generateCoverLetter,
  UserProfile,
  JobData,
} from "@/lib/ai/gemini";

async function getUserProfile(userId: string, username: string): Promise<UserProfile | null> {
  // Try by userId first, then fallback to username (handles db reset cases)
  let user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      username: true,
      githubUsername: true,
    },
  });

  if (!user) {
    user = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        githubUsername: true,
      },
    });
  }

  if (!user) return null;

  const solvedSubmissions = await prisma.submission.findMany({
    where: {
      userId: user.id,
      status: "ACCEPTED",
    },
    select: {
      problem: {
        select: {
          title: true,
          difficulty: true,
        },
      },
    },
    distinct: ["problemId"],
  });

  // GitHub repos - commented out for now (feature not complete)
  const githubRepos: { repoName: string; language: string | null; stars: number; description: string | null }[] = [];
  // TODO: Uncomment when GitHub integration is complete
  // try {
  //   const repos = await prisma.gitHubRepo.findMany({
  //     where: { userId: user.id },
  //     orderBy: { stars: "desc" },
  //     take: 10,
  //   });
  //   githubRepos = repos.map((r) => ({
  //     repoName: r.repoName,
  //     language: r.language,
  //     stars: r.stars,
  //     description: r.description,
  //   }));
  // } catch (e) {
  //   console.log("No GitHub repos found for user");
  // }

  const stats = {
    total: solvedSubmissions.length,
    easy: solvedSubmissions.filter((s) => s.problem.difficulty === "EASY").length,
    medium: solvedSubmissions.filter((s) => s.problem.difficulty === "MEDIUM").length,
    hard: solvedSubmissions.filter((s) => s.problem.difficulty === "HARD").length,
  };

  return {
    username: user.username,
    solvedProblems: solvedSubmissions.map((s) => ({
      title: s.problem.title,
      difficulty: s.problem.difficulty,
    })),
    githubRepos,
    stats,
  };
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { action, job, additionalContext } = body;

    if (!action || !job) {
      return NextResponse.json(
        { error: "Missing action or job data" },
        { status: 400 }
      );
    }

    const userProfile = await getUserProfile(user.userId, user.username);
    if (!userProfile) {
      return NextResponse.json({ error: "User not found. Please log out and log back in." }, { status: 404 });
    }

    const jobData: JobData = {
      title: job.title,
      companyName: job.companyName,
      description: job.description,
      location: job.location,
      type: job.type,
      workMode: job.workMode,
      experienceLevel: job.experienceLevel,
      minExperience: job.minExperience,
      maxExperience: job.maxExperience,
      salary: job.salary,
      skills: job.skills,
      requirements: job.requirements,
      benefits: job.benefits,
    };

    let result: string;

    switch (action) {
      case "match":
        result = await analyzeJobMatch(jobData, userProfile);
        return NextResponse.json({ analysis: result });

      case "tips":
        result = await getApplicationTips(jobData, userProfile);
        return NextResponse.json({ tips: result });

      case "skills":
        result = await analyzeSkillsGap(jobData, userProfile);
        return NextResponse.json({ analysis: result });

      case "interview":
        result = await generateInterviewQuestions(jobData);
        return NextResponse.json({ questions: result });

      case "cover-letter":
        result = await generateCoverLetter(jobData, userProfile, additionalContext);
        return NextResponse.json({ coverLetter: result });

      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  } catch (error) {
    console.error("Job AI assist error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI response" },
      { status: 500 }
    );
  }
}
