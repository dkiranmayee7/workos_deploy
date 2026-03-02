import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db';

export async function PATCH(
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
    const body = await request.json();
    const { interviewDate, interviewNotes } = body;

    // Verify the application exists and user has access
    const application = await prisma.jobApplication.findUnique({
      where: { id },
      include: {
        job: {
          select: { companyId: true },
        },
      },
    });

    if (!application) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      );
    }

    if (application.job.companyId !== session.userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Validate interview date if provided
    let parsedDate: Date | null = null;
    if (interviewDate !== undefined) {
      if (interviewDate === null) {
        // Allow clearing the interview date
        parsedDate = null;
      } else {
        parsedDate = new Date(interviewDate);
        if (isNaN(parsedDate.getTime())) {
          return NextResponse.json(
            { error: 'Invalid interview date' },
            { status: 400 }
          );
        }
      }
    }

    // Build update data
    const updateData: {
      interviewDate?: Date | null;
      interviewNotes?: string | null;
    } = {};

    if (interviewDate !== undefined) {
      updateData.interviewDate = parsedDate;
    }

    if (interviewNotes !== undefined) {
      updateData.interviewNotes = interviewNotes ? interviewNotes.trim() : null;
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: 'No data to update' },
        { status: 400 }
      );
    }

    // Update the application
    const updatedApplication = await prisma.jobApplication.update({
      where: { id },
      data: updateData,
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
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

    return NextResponse.json(updatedApplication);
  } catch (error) {
    console.error('Error updating interview:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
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

    // Verify the application exists and user has access
    const application = await prisma.jobApplication.findUnique({
      where: { id },
      include: {
        job: {
          select: { companyId: true },
        },
      },
    });

    if (!application) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      );
    }

    if (application.job.companyId !== session.userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Clear interview data
    const updatedApplication = await prisma.jobApplication.update({
      where: { id },
      data: {
        interviewDate: null,
        interviewNotes: null,
      },
    });

    return NextResponse.json(updatedApplication);
  } catch (error) {
    console.error('Error clearing interview:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
