import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db';

export async function PATCH(request: NextRequest) {
  try {
    const session = await getCurrentUser();

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Verify user is a company
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { role: true },
    });

    if (!user || user.role !== 'COMPANY') {
      return NextResponse.json(
        { error: 'Only companies can perform bulk updates' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { applicationIds, status } = body;

    // Validate inputs
    if (!applicationIds || !Array.isArray(applicationIds) || applicationIds.length === 0) {
      return NextResponse.json(
        { error: 'Application IDs are required' },
        { status: 400 }
      );
    }

    if (!status || !['PENDING', 'REVIEWED', 'ACCEPTED', 'REJECTED'].includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status' },
        { status: 400 }
      );
    }

    // Verify all applications belong to jobs owned by this company
    const applications = await prisma.jobApplication.findMany({
      where: {
        id: { in: applicationIds },
      },
      include: {
        job: {
          select: { companyId: true },
        },
      },
    });

    const unauthorizedApps = applications.filter(
      (app) => app.job.companyId !== session.userId
    );

    if (unauthorizedApps.length > 0) {
      return NextResponse.json(
        { error: 'You can only update applications for your own jobs' },
        { status: 403 }
      );
    }

    // Check if all requested applications were found
    if (applications.length !== applicationIds.length) {
      return NextResponse.json(
        { error: 'Some applications were not found' },
        { status: 404 }
      );
    }

    // Perform bulk update
    const result = await prisma.jobApplication.updateMany({
      where: {
        id: { in: applicationIds },
        job: {
          companyId: session.userId,
        },
      },
      data: { status },
    });

    return NextResponse.json({
      success: true,
      updatedCount: result.count,
    });
  } catch (error) {
    console.error('Error performing bulk update:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
