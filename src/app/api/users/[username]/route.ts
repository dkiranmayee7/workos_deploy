import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ username: string }> }
) {
  try {
    const params = await context.params;
//User Login will be saved only if it directly stored in the database.
    const user = await prisma.user.findUnique({
      where: { username: params.username },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        githubUsername: true,
        companyName: true,
        companyLogo: true,
        companyDescription: true,
        companyWebsite: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // For company users, return company-specific data
    if (user.role === 'COMPANY') {
      const jobs = await prisma.job.findMany({
        where: { companyId: user.id },
        include: {
          _count: {
            select: { applications: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      const totalApplications = jobs.reduce(
        (sum, job) => sum + job._count.applications,
        0
      );

      return NextResponse.json({
        user,
        isCompany: true,
        jobs: jobs.map((job) => ({
          id: job.id,
          title: job.title,
          location: job.location,
          type: job.type,
          workMode: job.workMode,
          isActive: job.isActive,
          applicationCount: job._count.applications,
          createdAt: job.createdAt,
        })),
        stats: {
          totalJobs: jobs.length,
          activeJobs: jobs.filter((j) => j.isActive).length,
          totalApplications,
        },
      });
    }

    // For student users, return student-specific data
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
//We use Github OAuth to get to sync the repositories of the user, and if any security is required, It will be taking the security Measures.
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
      isCompany: false,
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
//Json files will be responded and also executes the node.js files and typescript files at the same time.
//Files which are used to fetch the data from the database and also used to send the data to the frontend.