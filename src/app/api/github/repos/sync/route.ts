import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get user's GitHub access token
    const userData = await prisma.user.findUnique({
      where: { id: user.userId },
      select: { githubAccessToken: true },
    });

    if (!userData?.githubAccessToken) {
      return NextResponse.json(
        { error: 'GitHub not connected' },
        { status: 400 }
      );
    }

    // Fetch repos from GitHub
    const response = await fetch('https://api.github.com/user/repos?sort=updated&per_page=10', {
      headers: {
        Authorization: `Bearer ${userData.githubAccessToken}`,
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch GitHub repos' },
        { status: 500 }
      );
    }

    const repos = await response.json();

    // Clear old repos
    await prisma.gitHubRepo.deleteMany({ where: { userId: user.userId } });

    // Cache new repos
    for (const repo of repos) {
      await prisma.gitHubRepo.create({
        data: {
          userId: user.userId,
          repoName: repo.name,
          description: repo.description,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          language: repo.language,
          url: repo.html_url,
        },
      });
    }

    return NextResponse.json({ success: true, count: repos.length });
  } catch (error) {
    console.error('Error syncing repos:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
