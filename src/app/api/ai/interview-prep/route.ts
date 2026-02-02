import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { job } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are an expert technical interviewer in India. Generate comprehensive interview preparation material for this job.

**Job Details:**
- Position: ${job.title}
- Company: ${job.companyName}
- Location: ${job.location}
- Required Skills: ${job.skills?.join(', ') || 'Not specified'}
- Experience Level: ${job.experienceLevel || 'Not specified'}

Generate the following sections:

## Technical Questions (5-7 questions)
Include questions specific to the required skills. For each question:
- The question
- What the interviewer is looking for
- A brief hint for the answer

## Behavioral Questions (3-4 questions)
Common HR/behavioral questions asked in Indian tech companies like:
- Questions about teamwork
- Handling pressure/deadlines
- Career goals

## Company-Specific Tips
- What to research about ${job.companyName}
- Recent news or products to mention
- Company culture points

## Salary Negotiation Tips (India-specific)
- How to discuss salary expectations in LPA
- When to negotiate
- Common benefits to ask for

## Final Tips
- What to wear (Indian office culture)
- Questions to ask the interviewer
- Follow-up etiquette

Keep responses practical and India-specific.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const questions = response.text();

    return NextResponse.json({ questions });
  } catch (error: any) {
    console.error('Interview prep error:', error);
    return NextResponse.json(
      { error: 'Failed to generate interview questions', questions: 'Unable to generate interview prep at this time.' },
      { status: 500 }
    );
  }
}
