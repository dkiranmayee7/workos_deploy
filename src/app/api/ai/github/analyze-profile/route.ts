import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { geminiModel } from '@/lib/ai/gemini';

interface Repo {
  repoName: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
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

    const { repos } = await request.json();

    if (!repos || !Array.isArray(repos) || repos.length === 0) {
      return NextResponse.json(
        { error: 'No repositories provided' },
        { status: 400 }
      );
    }

    const repoSummary = repos.map((r: Repo) => ({
      name: r.repoName,
      description: r.description,
      stars: r.stars,
      forks: r.forks,
      language: r.language,
    }));

    const languages = [...new Set(repos.map((r: Repo) => r.language).filter(Boolean))];
    const totalStars = repos.reduce((sum: number, r: Repo) => sum + r.stars, 0);
    const totalForks = repos.reduce((sum: number, r: Repo) => sum + r.forks, 0);

    const prompt = `Analyze this developer's GitHub profile based on their repositories:

Repositories (${repos.length} total):
${JSON.stringify(repoSummary, null, 2)}

Statistics:
- Total Stars: ${totalStars}
- Total Forks: ${totalForks}
- Languages Used: ${languages.join(', ')}

Provide a comprehensive analysis in this exact JSON format:
{
  "summary": "A 2-3 sentence overview of the developer's profile and coding focus",
  "strengths": ["strength1", "strength2", "strength3"],
  "improvements": ["improvement1", "improvement2", "improvement3"],
  "techStack": ["tech1", "tech2", "tech3", "tech4"],
  "recommendations": "A paragraph with specific recommendations for career growth and skill development"
}

Be specific and constructive. Focus on:
1. Technical expertise based on languages and project types
2. Project diversity and quality indicators
3. Areas where they could expand their skills
4. Career advice based on their current trajectory

Return ONLY valid JSON, no markdown or explanation.`;

    const result = await geminiModel.generateContent(prompt);
    const responseText = result.response.text();

    // Parse the JSON response
    let analysis;
    try {
      // Remove any markdown code blocks if present
      const cleanedResponse = responseText
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();
      analysis = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error('Failed to parse AI response:', responseText);
      // Provide a fallback response
      analysis = {
        summary: "Based on your repositories, you appear to be an active developer with diverse projects.",
        strengths: [
          "Active GitHub presence with multiple repositories",
          `Experience with ${languages.slice(0, 3).join(', ')}`,
          "Demonstrates project variety"
        ],
        improvements: [
          "Consider adding more detailed README files",
          "Explore contributing to open source projects",
          "Add more documentation to your projects"
        ],
        techStack: languages.slice(0, 6),
        recommendations: "Continue building projects and consider specializing in one or two technologies to deepen your expertise. Contributing to open source can also help you learn from other developers and build your reputation."
      };
    }

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('GitHub profile analysis error:', error);
    return NextResponse.json(
      { error: 'Analysis failed' },
      { status: 500 }
    );
  }
}
