import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const session = await getCurrentUser();

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get the user to check if they are a company
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { role: true },
    });

    if (!user || user.role !== 'COMPANY') {
      return NextResponse.json(
        { error: 'Only companies can access this endpoint' },
        { status: 403 }
      );
    }

    // Parse query parameters
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const sortBy = searchParams.get('sortBy') || 'appliedAt';
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 'asc' : 'desc';
    const status = searchParams.get('status');
    const jobId = searchParams.get('jobId');
    const search = searchParams.get('search');
    const skillLevel = searchParams.get('skillLevel');
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');

    // Build where clause
    const where: Record<string, unknown> = {
      job: {
        companyId: session.userId,
      },
    };

    if (status && ['PENDING', 'REVIEWED', 'ACCEPTED', 'REJECTED'].includes(status)) {
      where.status = status;
    }

    if (jobId) {
      where.jobId = jobId;
    }

    if (search) {
      where.OR = [
        { user: { username: { contains: search, mode: 'insensitive' } } },
        { user: { email: { contains: search, mode: 'insensitive' } } },
      ];
    }

    // Skill level filter
    if (skillLevel && ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT'].includes(skillLevel)) {
      where.user = { ...(where.user as object || {}), skillLevel };
    }

    // Date range filter
    if (dateFrom || dateTo) {
      const appliedAtFilter: Record<string, Date> = {};
      if (dateFrom) {
        appliedAtFilter.gte = new Date(dateFrom);
      }
      if (dateTo) {
        const endDate = new Date(dateTo);
        endDate.setHours(23, 59, 59, 999);
        appliedAtFilter.lte = endDate;
      }
      where.appliedAt = appliedAtFilter;
    }

    // Build orderBy clause
    type OrderByClause = Record<string, 'asc' | 'desc' | Record<string, 'asc' | 'desc'>>;
    let orderBy: OrderByClause = {};

    switch (sortBy) {
      case 'appliedAt':
        orderBy = { appliedAt: sortOrder };
        break;
      case 'status':
        orderBy = { status: sortOrder };
        break;
      case 'username':
        orderBy = { user: { username: sortOrder } };
        break;
      case 'interviewDate':
        orderBy = { interviewDate: sortOrder };
        break;
      case 'assessmentScore':
        orderBy = { user: { assessmentScore: sortOrder } };
        break;
      default:
        orderBy = { appliedAt: sortOrder };
    }

    // Get total count
    const total = await prisma.jobApplication.count({ where });

    // Get applications with pagination
    const applications = await prisma.jobApplication.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
            skillLevel: true,
            assessmentScore: true,
            assessmentTakenAt: true,
            githubUsername: true,
          },
        },
        job: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    // Get submission stats for each applicant
    const applicantIds = applications.map((app) => app.userId);
    const submissionStats = await prisma.submission.groupBy({
      by: ['userId'],
      where: {
        userId: { in: applicantIds },
        status: 'ACCEPTED',
      },
      _count: {
        id: true,
      },
    });

    const statsMap = new Map(
      submissionStats.map((stat) => [stat.userId, stat._count.id])
    );

    // Enrich applications with stats
    const enrichedApplications = applications.map((app) => ({
      ...app,
      notesCount: 0, // TODO: Add notes count when notes relation is available
      solvedProblems: statsMap.get(app.userId) || 0,
    }));

    return NextResponse.json({
      applications: enrichedApplications,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching company applications:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
