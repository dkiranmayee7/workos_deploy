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

    // Get all jobs posted by this company
    const jobs = await prisma.job.findMany({
      where: { companyId: session.userId },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { applications: true },
        },
      },
    });

    // Transform to include applicationCount
    const jobsWithCount = jobs.map((job) => ({
      ...job,
      applicationCount: job._count.applications,
    }));

    return NextResponse.json(jobsWithCount);
  } catch (error) {
    console.error('Error fetching company jobs:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
