import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { geminiModel } from '@/lib/ai/gemini';

interface Repo {
  repoName: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  url: string;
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

    const { repo, githubUsername } = await request.json();

    if (!repo) {
      return NextResponse.json(
        { error: 'Repository data required' },
        { status: 400 }
      );
    }

    // Try to fetch README from GitHub API
    let readmeContent = null;
    try {
      const readmeRes = await fetch(
        `https://api.github.com/repos/${githubUsername}/${repo.repoName}/readme`,
        {
          headers: {
            Accept: 'application/vnd.github.raw',
          },
        }
      );
      if (readmeRes.ok) {
        readmeContent = await readmeRes.text();
        // Limit README size
        if (readmeContent.length > 3000) {
          readmeContent = readmeContent.substring(0, 3000) + '...';
        }
      }
    } catch (e) {
      console.log('Could not fetch README');
    }

    // Try to fetch languages
    let languages = null;
    try {
      const langRes = await fetch(
        `https://api.github.com/repos/${githubUsername}/${repo.repoName}/languages`
      );
      if (langRes.ok) {
        languages = await langRes.json();
      }
    } catch (e) {
      console.log('Could not fetch languages');
    }

    const prompt = `Analyze this GitHub repository and provide detailed insights:

**Repository:** ${repo.repoName}
**Description:** ${repo.description || 'No description'}
**Primary Language:** ${repo.language || 'Unknown'}
**Stars:** ${repo.stars}
**Forks:** ${repo.forks}
**URL:** ${repo.url}

${languages ? `**Languages Used:** ${JSON.stringify(languages)}` : ''}

${readmeContent ? `**README Content:**\n${readmeContent}` : ''}

Please analyze this repository and provide:

## Project Overview
Summarize what this project does and its purpose.

## Technical Analysis
- Main technologies and frameworks used
- Architecture patterns (if identifiable)
- Code organization assessment

## Strengths
What makes this repository stand out?

## Suggestions for Improvement
- Code quality improvements
- Feature suggestions
- Documentation recommendations
- Best practices that could be applied

## Learning Opportunities
What can someone learn from this project?

## Career Impact
How does this project look to potential employers?

Be specific, constructive, and encouraging. Format the response in clean markdown.`;

    const result = await geminiModel.generateContent(prompt);
    const analysis = result.response.text();

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error('Repository analysis error:', error);
    return NextResponse.json(
      { error: 'Analysis failed' },
      { status: 500 }
    );
  }
}
