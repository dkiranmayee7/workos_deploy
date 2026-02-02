import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { job, userSkills } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are an expert cover letter writer specializing in the Indian job market. Generate a professional cover letter for this job application.

**Job Details:**
- Position: ${job.title}
- Company: ${job.companyName}
- Location: ${job.location}
- Required Skills: ${job.skills?.join(', ') || 'Not specified'}
- Salary: ${job.salary || 'Not disclosed'}

**Candidate's Skills (if provided):**
${userSkills?.length > 0 ? userSkills.join(', ') : 'General software engineering skills'}

**Requirements:**
1. Keep it professional yet personable
2. Highlight relevant skills matching the job
3. Show enthusiasm for the company (mention the company specifically)
4. Keep it concise (under 300 words)
5. Use a format suitable for Indian companies
6. Include a strong opening and closing
7. Don't use placeholder brackets like [Your Name] - write it as a template

Generate only the cover letter content, ready to be customized with the candidate's name.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const coverLetter = response.text();

    return NextResponse.json({ coverLetter });
  } catch (error: any) {
    console.error('Cover letter generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate cover letter', coverLetter: 'Unable to generate cover letter at this time.' },
      { status: 500 }
    );
  }
}
