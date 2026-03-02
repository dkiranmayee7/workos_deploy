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

    // Verify user is a company
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { role: true, companyName: true },
    });

    if (!user || user.role !== 'COMPANY') {
      return NextResponse.json(
        { error: 'Only companies can export applications' },
        { status: 403 }
      );
    }

    // Parse query parameters for filtering
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const jobId = searchParams.get('jobId');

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

    // Get all applications with full details
    const applications = await prisma.jobApplication.findMany({
      where,
      orderBy: { appliedAt: 'desc' },
      include: {
        user: {
          select: {
            username: true,
            email: true,
            skillLevel: true,
            assessmentScore: true,
            githubUsername: true,
          },
        },
        job: {
          select: {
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

    // Generate CSV content
    const headers = [
      'Job Title',
      'Candidate Name',
      'Candidate Email',
      'Status',
      'Applied Date',
      'Skill Level',
      'Assessment Score',
      'Problems Solved',
      'GitHub Username',
      'Interview Date',
      'Interview Notes',
      'Cover Letter',
    ];

    const escapeCSV = (value: string | null | undefined): string => {
      if (value === null || value === undefined) return '';
      const str = String(value);
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const rows = applications.map((app) => {
      const solvedProblems = statsMap.get(app.userId) || 0;
      return [
        escapeCSV(app.job.title),
        escapeCSV(app.user.username),
        escapeCSV(app.user.email),
        escapeCSV(app.status),
        escapeCSV(app.appliedAt.toISOString().split('T')[0]),
        escapeCSV(app.user.skillLevel),
        escapeCSV(app.user.assessmentScore?.toString()),
        escapeCSV(solvedProblems.toString()),
        escapeCSV(app.user.githubUsername),
        escapeCSV(app.interviewDate?.toISOString().split('T')[0]),
        escapeCSV(app.interviewNotes),
        escapeCSV(app.coverLetter),
      ].join(',');
    });

    const csv = [headers.join(','), ...rows].join('\n');

    // Return CSV file
    const filename = `applications-${new Date().toISOString().split('T')[0]}.csv`;

    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('Error exporting applications:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
