import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;

    const job = await prisma.job.findUnique({
      where: { id: params.id },
      include: {
        company: {
          select: {
            id: true,
            username: true,
            email: true,
            companyName: true,
            companyLogo: true,
            companyWebsite: true,
          },
        },
        _count: {
          select: { applications: true },
        },
      },
    });

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ...job,
      applicationCount: job._count.applications,
    });
  } catch (error) {
    console.error('Error fetching job:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getCurrentUser();

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const params = await context.params;
    const body = await request.json();

    // Verify the job belongs to the company
    const existingJob = await prisma.job.findUnique({
      where: { id: params.id },
      select: { companyId: true },
    });

    if (!existingJob) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    if (existingJob.companyId !== session.userId) {
      return NextResponse.json(
        { error: 'You can only update your own jobs' },
        { status: 403 }
      );
    }

    // Build update data (only include fields that are provided)
    const updateData: any = {};
    if (body.title !== undefined) updateData.title = body.title;
    if (body.description !== undefined) updateData.description = body.description;
    if (body.location !== undefined) updateData.location = body.location;
    if (body.type !== undefined) updateData.type = body.type;
    if (body.workMode !== undefined) updateData.workMode = body.workMode;
    if (body.experienceLevel !== undefined) updateData.experienceLevel = body.experienceLevel;
    if (body.minExperience !== undefined) updateData.minExperience = body.minExperience;
    if (body.maxExperience !== undefined) updateData.maxExperience = body.maxExperience;
    if (body.salaryMin !== undefined) updateData.salaryMin = body.salaryMin;
    if (body.salaryMax !== undefined) updateData.salaryMax = body.salaryMax;
    if (body.salary !== undefined) updateData.salary = body.salary;
    if (body.requirements !== undefined) updateData.requirements = body.requirements;
    if (body.skills !== undefined) updateData.skills = body.skills;
    if (body.benefits !== undefined) updateData.benefits = body.benefits;
    if (body.isActive !== undefined) updateData.isActive = body.isActive;
    if (body.urgentHiring !== undefined) updateData.urgentHiring = body.urgentHiring;

    // Update the job
    const updatedJob = await prisma.job.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json(updatedJob);
  } catch (error) {
    console.error('Error updating job:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getCurrentUser();

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const params = await context.params;

    // Verify the job belongs to the company
    const existingJob = await prisma.job.findUnique({
      where: { id: params.id },
      select: { companyId: true },
    });

    if (!existingJob) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    if (existingJob.companyId !== session.userId) {
      return NextResponse.json(
        { error: 'You can only delete your own jobs' },
        { status: 403 }
      );
    }

    // Delete the job (applications will be deleted automatically due to cascade)
    await prisma.job.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting job:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
