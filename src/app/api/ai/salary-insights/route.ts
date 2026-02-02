import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { job } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are a salary and compensation expert for the Indian tech job market. Provide detailed salary insights for this position.

**Job Details:**
- Position: ${job.title}
- Company: ${job.companyName}
- Location: ${job.location}
- Listed Salary: ${job.salary || 'Not disclosed'}
- Experience Level: ${job.experienceLevel || 'Not specified'}
- Required Skills: ${job.skills?.join(', ') || 'Not specified'}

Provide detailed analysis in the following format:

## Salary Range Analysis
- Is the listed salary competitive for this role in ${job.location}?
- Market rate comparison (in LPA - Lakhs Per Annum)
- How does ${job.companyName} typically pay compared to market?

## Salary Breakdown (Typical Indian Package Structure)
- Base Salary (Fixed): XX LPA
- Variable/Bonus: XX LPA
- ESOPs/RSUs: If applicable
- Other benefits value

## Location Factor
- How does ${job.location} compare to other Indian tech hubs?
- Cost of living consideration
- In-hand salary estimate after taxes

## Experience-Based Expectations
- Fresher (0-1 years): XX LPA
- Junior (1-3 years): XX LPA
- Mid (3-5 years): XX LPA
- Senior (5-8 years): XX LPA
- Lead (8+ years): XX LPA

## Negotiation Strategy
- What's a reasonable counter-offer?
- Best time to negotiate (offer stage vs later)
- Non-salary benefits to negotiate (WFH, joining bonus, etc.)

## Red Flags & Green Flags
- What to watch out for in the offer
- Good signs in the compensation structure

## Tax Implications
- Approximate tax for this salary range
- Tax-saving components to ask for (HRA, LTA, etc.)

All amounts should be in Indian Rupees (₹) and LPA format.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const insights = response.text();

    return NextResponse.json({ insights });
  } catch (error: any) {
    console.error('Salary insights error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze salary', insights: 'Unable to analyze salary at this time.' },
      { status: 500 }
    );
  }
}
