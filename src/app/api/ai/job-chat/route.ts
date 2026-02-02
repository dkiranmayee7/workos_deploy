import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const jobContext = context.jobs?.map((j: any) => `${j.title} at ${j.companyName} (${j.location})`).join('\n') || 'No jobs loaded';
    const selectedJobContext = context.selectedJob
      ? `Currently viewing: ${context.selectedJob.title} at ${context.selectedJob.companyName}`
      : 'No job selected';

    const prompt = `You are an AI career advisor specializing in the Indian tech job market. You help users with job search, career advice, interview preparation, and salary negotiation.

**Context:**
Available Jobs:
${jobContext}

${selectedJobContext}

**User's Question:**
${message}

**Guidelines:**
1. Be helpful, concise, and practical
2. Use Indian context (salaries in LPA, Indian cities, local companies)
3. If asked about specific companies, provide accurate information about Indian tech companies
4. For salary questions, always use LPA (Lakhs Per Annum) format
5. Be encouraging but realistic
6. If you don't know something specific, say so rather than making up information
7. Keep responses under 200 words unless detailed explanation is needed

Respond naturally and helpfully:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const aiResponse = response.text();

    return NextResponse.json({ response: aiResponse });
  } catch (error: any) {
    console.error('Job chat error:', error);
    return NextResponse.json(
      { error: 'Failed to get response', response: 'Sorry, I encountered an error. Please try again.' },
      { status: 500 }
    );
  }
}
