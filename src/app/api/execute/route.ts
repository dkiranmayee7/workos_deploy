import { NextRequest, NextResponse } from 'next/server';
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

    const { code, language, testCases } = await request.json();

    if (!code || !language || !testCases) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const results = [];
    let passedCount = 0;

    for (const testCase of testCases) {
      const { input, expectedOutput, isHidden } = testCase;

      const executionResult = await executeCode(code, language, input);

      const passed = executionResult.success &&
        validateOutput(executionResult.output, expectedOutput);

      if (passed) passedCount++;

      results.push({
        input: isHidden ? '(hidden)' : input,
        expectedOutput: isHidden ? '(hidden)' : expectedOutput,
        actualOutput: isHidden ? '(hidden)' : executionResult.output,
        passed,
        error: executionResult.error,
        runtime: executionResult.runtime,
        isHidden,
      });
    }

    const allPassed = passedCount === testCases.length;

    return NextResponse.json({
      success: allPassed,
      testCasesPassed: passedCount,
      testCasesTotal: testCases.length,
      results,
    });
  } catch (error: any) {
    console.error('Execute error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
