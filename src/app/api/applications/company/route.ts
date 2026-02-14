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

    // Get all applications for jobs posted by this company
    const applications = await prisma.jobApplication.findMany({
      where: {
        job: {
          companyId: session.userId,
        },
      },
      orderBy: { appliedAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
            skillLevel: true,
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

    return NextResponse.json(applications);
  } catch (error) {
    console.error('Error fetching company applications:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
