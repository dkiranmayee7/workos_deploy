import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { executeCode, validateOutput } from '@/lib/api/codeExecution';
import { getCurrentUser } from '@/lib/auth/session';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { problemId, code, language } = await request.json();

    if (!problemId || !code || !language) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Fetch problem with all test cases
    const problem = await prisma.problem.findUnique({
      where: { id: problemId },
    });

    if (!problem) {
      return NextResponse.json(
        { error: 'Problem not found' },
        { status: 404 }
      );
    }

    const testCases = problem.testCases as any[];
    const results = [];
    let passedCount = 0;
    let totalRuntime = 0;
    let status: 'ACCEPTED' | 'WRONG_ANSWER' | 'RUNTIME_ERROR' | 'TIME_LIMIT' = 'ACCEPTED';

    let totalMemory = 0;

    // Execute against all test cases
    for (const testCase of testCases) {
      const { input, expectedOutput } = testCase;

      const executionResult = await executeCode(code, language, input);

      if (!executionResult.success) {
        status = executionResult.error?.includes('Time limit') ? 'TIME_LIMIT' : 'RUNTIME_ERROR';
        passedCount = 0;
        break;
      }

      const passed = validateOutput(executionResult.output, expectedOutput);
      if (passed) {
        passedCount++;
      } else {
        status = 'WRONG_ANSWER';
      }

      totalRuntime += executionResult.runtime || 0;
      totalMemory += executionResult.memory || 0;

      results.push({
        input: testCase.isHidden ? '(hidden)' : input,
        expectedOutput: testCase.isHidden ? '(hidden)' : expectedOutput,
        actualOutput: testCase.isHidden ? '(hidden)' : executionResult.output,
        passed,
        isHidden: testCase.isHidden,
      });
    }

    // If all passed, set status to ACCEPTED
    if (passedCount === testCases.length) {
      status = 'ACCEPTED';
    }

    const avgRuntime = Math.round(totalRuntime / testCases.length);
    const avgMemory = testCases.length > 0 ? Math.round(totalMemory / testCases.length) : null;

    // Save submission
    const submission = await prisma.submission.create({
      data: {
        userId: user.userId,
        problemId,
        code,
        language,
        status,
        runtime: avgRuntime,
        memory: avgMemory,
        testCasesPassed: passedCount,
        testCasesTotal: testCases.length,
      },
    });

    // Update problem stats
    await prisma.problem.update({
      where: { id: problemId },
      data: {
        submissions: { increment: 1 },
        acceptanceRate: {
          set: await calculateAcceptanceRate(problemId),
        },
      },
    });

    return NextResponse.json({
      success: status === 'ACCEPTED',
      submission: {
        id: submission.id,
        status,
        testCasesPassed: passedCount,
        testCasesTotal: testCases.length,
        runtime: avgRuntime,
      },
      results,
    });
  } catch (error: any) {
    console.error('Submit error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function calculateAcceptanceRate(problemId: string): Promise<number> {
  const totalSubmissions = await prisma.submission.count({
    where: { problemId },
  });

  if (totalSubmissions === 0) return 0;

  const acceptedSubmissions = await prisma.submission.count({
    where: {
      problemId,
      status: 'ACCEPTED',
    },
  });

  return Math.round((acceptedSubmissions / totalSubmissions) * 100);
}
