import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ username: string }> }
) {
  try {
    const params = await context.params;

    const user = await prisma.user.findUnique({
      where: { username: params.username },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        githubUsername: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get solved problems
    const solvedSubmissions = await prisma.submission.findMany({
      where: {
        userId: user.id,
        status: 'ACCEPTED',
      },
      select: {
        problemId: true,
        problem: {
          select: {
            id: true,
            title: true,
            difficulty: true,
            slug: true,
          },
        },
        submittedAt: true,
      },
      distinct: ['problemId'],
      orderBy: { submittedAt: 'desc' },
    });

    // Get GitHub repos (note: model is GitHubRepo with capital H)
    let githubRepos: any[] = [];
    try {
      githubRepos = await prisma.gitHubRepo.findMany({
        where: { userId: user.id },
        orderBy: { stars: 'desc' },
        take: 10,
      });
    } catch (e) {
      // GitHub repos might not be synced
    }

    return NextResponse.json({
      user,
      solvedProblems: solvedSubmissions.map((s) => ({
        ...s.problem,
        solvedAt: s.submittedAt,
      })),
      githubRepos,
      stats: {
        total: solvedSubmissions.length,
        easy: solvedSubmissions.filter((s) => s.problem.difficulty === 'EASY').length,
        medium: solvedSubmissions.filter((s) => s.problem.difficulty === 'MEDIUM').length,
        hard: solvedSubmissions.filter((s) => s.problem.difficulty === 'HARD').length,
      },
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
