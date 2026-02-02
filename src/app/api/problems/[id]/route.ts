import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;

    const problem = await prisma.problem.findUnique({
      where: { id: params.id },
    });

    if (!problem) {
      return NextResponse.json(
        { error: 'Problem not found' },
        { status: 404 }
      );
    }

    // Filter out hidden test cases for the response
    const problemWithVisibleTests = {
      ...problem,
      testCases: (problem.testCases as any[]).map((tc: any) => ({
        input: tc.input,
        expectedOutput: tc.isHidden ? null : tc.expectedOutput,
        isHidden: tc.isHidden,
      })),
    };

    return NextResponse.json(problemWithVisibleTests);
  } catch (error) {
    console.error('Error fetching problem:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
