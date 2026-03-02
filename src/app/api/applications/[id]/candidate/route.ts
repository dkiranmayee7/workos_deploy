import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getCurrentUser();

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = await params;

    // Get the application and verify access
    const application = await prisma.jobApplication.findUnique({
      where: { id },
      include: {
        job: {
          select: { companyId: true, title: true },
        },
        user: {
          select: {
            id: true,
            username: true,
            email: true,
            skillLevel: true,
            assessmentScore: true,
            assessmentTakenAt: true,
            githubUsername: true,
            createdAt: true,
          },
        },
      },
    });

    if (!application) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      );
    }

    // Only allow the company to view candidate details
    if (application.job.companyId !== session.userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const candidateId = application.user.id;

    // Get submission statistics
    const submissionStats = await prisma.submission.groupBy({
      by: ['status'],
      where: { userId: candidateId },
      _count: { id: true },
    });

    const totalSubmissions = submissionStats.reduce((acc, stat) => acc + stat._count.id, 0);
    const acceptedSubmissions = submissionStats.find((s) => s.status === 'ACCEPTED')?._count.id || 0;

    // Get solved problems count (unique problems with ACCEPTED submissions)
    const solvedProblemsCount = await prisma.submission.groupBy({
      by: ['problemId'],
      where: {
        userId: candidateId,
        status: 'ACCEPTED',
      },
    });

    // Get recent submissions with problem details
    const recentSubmissions = await prisma.submission.findMany({
      where: { userId: candidateId },
      orderBy: { submittedAt: 'desc' },
      take: 10,
      include: {
        problem: {
          select: {
            id: true,
            title: true,
            slug: true,
            difficulty: true,
          },
        },
      },
    });

    // Get problems solved by difficulty
    const solvedByDifficulty = await prisma.submission.findMany({
      where: {
        userId: candidateId,
        status: 'ACCEPTED',
      },
      select: {
        problemId: true,
        problem: {
          select: { difficulty: true },
        },
      },
      distinct: ['problemId'],
    });

    const difficultyBreakdown = {
      EASY: 0,
      MEDIUM: 0,
      HARD: 0,
    };

    solvedByDifficulty.forEach((sub) => {
      difficultyBreakdown[sub.problem.difficulty]++;
    });

    // Get GitHub repos if available
    let githubRepos: Array<{
      id: string;
      repoName: string;
      description: string | null;
      stars: number;
      forks: number;
      language: string | null;
      url: string;
    }> = [];

    if (application.user.githubUsername) {
      githubRepos = await prisma.gitHubRepo.findMany({
        where: { userId: candidateId },
        orderBy: { stars: 'desc' },
        take: 6,
        select: {
          id: true,
          repoName: true,
          description: true,
          stars: true,
          forks: true,
          language: true,
          url: true,
        },
      });
    }

    // Get other applications by this candidate
    const otherApplications = await prisma.jobApplication.findMany({
      where: {
        userId: candidateId,
        job: { companyId: session.userId },
        id: { not: id },
      },
      include: {
        job: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: { appliedAt: 'desc' },
    });

    return NextResponse.json({
      candidate: {
        ...application.user,
        memberSince: application.user.createdAt,
      },
      application: {
        id: application.id,
        status: application.status,
        appliedAt: application.appliedAt,
        coverLetter: application.coverLetter,
        interviewDate: application.interviewDate,
        interviewNotes: application.interviewNotes,
        jobTitle: application.job.title,
      },
      stats: {
        totalSubmissions,
        acceptedSubmissions,
        solvedProblems: solvedProblemsCount.length,
        successRate: totalSubmissions > 0
          ? Math.round((acceptedSubmissions / totalSubmissions) * 100)
          : 0,
        difficultyBreakdown,
      },
      recentSubmissions: recentSubmissions.map((sub) => ({
        id: sub.id,
        status: sub.status,
        runtime: sub.runtime,
        memory: sub.memory,
        submittedAt: sub.submittedAt,
        problem: sub.problem,
      })),
      githubRepos,
      otherApplications: otherApplications.map((app) => ({
        id: app.id,
        status: app.status,
        appliedAt: app.appliedAt,
        jobTitle: app.job.title,
        jobId: app.job.id,
      })),
    });
  } catch (error) {
    console.error('Error fetching candidate profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
