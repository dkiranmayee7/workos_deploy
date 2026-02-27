import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth/session';
import { geminiModel } from '@/lib/ai/gemini';

type SkillLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';

function calculateSkillLevel(score: number): SkillLevel {
  // Max score is 135 (5 easy × 10 + 3 medium × 15 + 2 hard × 20)
  if (score >= 108) return 'EXPERT';      // 80%+
  if (score >= 81) return 'ADVANCED';     // 60%+
  if (score >= 54) return 'INTERMEDIATE'; // 40%+
  return 'BEGINNER';
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { score, answers } = body;

    if (typeof score !== 'number' || score < 0 || score > 135) {
      return NextResponse.json(
        { error: 'Invalid score' },
        { status: 400 }
      );
    }

    const skillLevel = calculateSkillLevel(score);

    // Update user with assessment results
    await prisma.user.update({
      where: { id: user.userId },
      data: {
        skillLevel,
        assessmentScore: score,
        assessmentTakenAt: new Date(),
      },
    });

    // Generate AI feedback (optional, non-blocking)
    let aiFeedback = null;
    try {
      const prompt = `A user completed a coding skill assessment and scored ${score}/135 points.
Their skill level is: ${skillLevel}

Based on this score, provide a brief (2-3 sentences) personalized message:
1. Acknowledge their current level
2. Give one specific tip for improvement
3. Be encouraging

Keep it concise and motivating.`;

      const result = await geminiModel.generateContent(prompt);
      aiFeedback = result.response.text();
    } catch (aiError) {
      console.error('AI feedback error:', aiError);
    }

    return NextResponse.json({
      success: true,
      skillLevel,
      score,
      aiFeedback,
    });
  } catch (error) {
    console.error('Assessment submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userData = await prisma.user.findUnique({
      where: { id: user.userId },
      select: {
        skillLevel: true,
        assessmentScore: true,
        assessmentTakenAt: true,
      },
    });

    return NextResponse.json({
      hasTakenAssessment: !!userData?.skillLevel,
      ...userData,
    });
  } catch (error) {
    console.error('Assessment fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
