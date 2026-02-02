import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { jobs, userSkills } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const jobSummaries = jobs.slice(0, 10).map((job: any) => ({
      title: job.title,
      company: job.companyName,
      skills: job.skills,
      location: job.location,
      salary: job.salary,
      experience: job.experienceLevel,
    }));

    const prompt = `You are an AI career advisor for the Indian job market. Analyze these jobs and provide personalized recommendations.

**Available Jobs:**
${JSON.stringify(jobSummaries, null, 2)}

**User's Skills (if provided):**
${userSkills.length > 0 ? userSkills.join(', ') : 'Not specified'}

Please provide:
1. **Top 3 Best Matching Jobs** - Based on skills alignment and market demand
2. **Skills Gap Analysis** - What skills should the user learn
3. **Market Insights** - Current trends in the Indian tech job market
4. **Salary Expectations** - Realistic salary ranges in LPA (Lakhs Per Annum)
5. **Quick Tips** - 3 actionable tips for job hunting in India

Keep the response concise and practical. Use Indian context (LPA for salaries, Indian cities, etc).`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const analysis = response.text();

    return NextResponse.json({ analysis });
  } catch (error: any) {
    console.error('Job match analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze job matches', analysis: 'Unable to analyze jobs at this time. Please try again later.' },
      { status: 500 }
    );
  }
}
