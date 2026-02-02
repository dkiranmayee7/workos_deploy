import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth/session';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const difficulty = searchParams.get('difficulty');
    const tag = searchParams.get('tag');
    const search = searchParams.get('search');

    const user = await getCurrentUser();

    // Build where clause
    const where: any = {};
    if (difficulty) {
      where.difficulty = difficulty;
    }
    if (tag) {
      where.tags = { has: tag };
    }
    if (search) {
      where.title = { contains: search, mode: 'insensitive' };
    }

    const problems = await prisma.problem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        slug: true,
        difficulty: true,
        tags: true,
        acceptanceRate: true,
        submissions: true,
      },
    });

    // Get user's solved problems if logged in
    let solvedProblems: string[] = [];
    if (user) {
      const submissions = await prisma.submission.findMany({
        where: {
          userId: user.userId,
          status: 'ACCEPTED',
        },
        select: {
          problemId: true,
        },
        distinct: ['problemId'],
      });
      solvedProblems = submissions.map((s) => s.problemId);
    }

    const problemsWithStatus = problems.map((problem) => ({
      ...problem,
      solved: solvedProblems.includes(problem.id),
    }));

    return NextResponse.json(problemsWithStatus);
  } catch (error) {
    console.error('Error fetching problems:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
