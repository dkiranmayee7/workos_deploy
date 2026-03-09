import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const geminiModel = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

export async function getAIHint(problemTitle: string, problemDescription: string, userCode: string, language: string) {
  const prompt = `You are a coding mentor helping a student solve a LeetCode-style problem.

Problem: ${problemTitle}
Description: ${problemDescription}

The student's current code (${language}):
\`\`\`${language.toLowerCase()}
${userCode}
\`\`\`

Provide a helpful hint WITHOUT giving away the complete solution. Guide them towards the right approach.
- If their code is empty or just starter code, explain the problem-solving approach
- If they have some code, point out what's good and hint at what might be missing
- Keep the hint concise (2-3 sentences)
- Be encouraging`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function reviewCode(problemTitle: string, problemDescription: string, userCode: string, language: string) {
  const prompt = `You are an expert code reviewer. Review this code for a coding problem.

Problem: ${problemTitle}
Description: ${problemDescription}

Code (${language}):
\`\`\`${language.toLowerCase()}
${userCode}
\`\`\`

Provide a brief code review covering:
1. **Correctness**: Will this code solve the problem? Any bugs?
2. **Efficiency**: Time and space complexity analysis
3. **Code Quality**: Readability, naming, best practices
4. **Suggestions**: 1-2 specific improvements

Keep the review concise and actionable. Use markdown formatting.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function explainApproach(problemTitle: string, problemDescription: string, constraints: string) {
  const prompt = `You are a coding tutor explaining how to approach a problem.

Problem: ${problemTitle}
Description: ${problemDescription}
Constraints: ${constraints}

Explain the optimal approach to solve this problem:
1. **Key Insight**: What's the core idea to solve this?
2. **Algorithm**: Which algorithm/data structure to use and why
3. **Steps**: Break down the solution into clear steps
4. **Complexity**: Expected time and space complexity

Do NOT provide actual code. Focus on teaching the approach.
Keep it concise and beginner-friendly.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function analyzeComplexity(userCode: string, language: string) {
  const prompt = `Analyze the time and space complexity of this code:

\`\`\`${language.toLowerCase()}
${userCode}
\`\`\`

Provide:
1. **Time Complexity**: O(?) with brief explanation
2. **Space Complexity**: O(?) with brief explanation
3. **Can it be optimized?**: Yes/No with one-line explanation

Keep the analysis concise. Use Big O notation.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function getPersonalizedRecommendations(
  solvedProblems: { title: string; difficulty: string; tags: string[] }[],
  totalProblems: { title: string; difficulty: string; tags: string[] }[],
  userSkillLevel?: string | null
) {
  const solvedTags = solvedProblems.flatMap(p => p.tags);
  const tagCounts: Record<string, number> = {};
  solvedTags.forEach(tag => {
    tagCounts[tag] = (tagCounts[tag] || 0) + 1;
  });

  const difficultyCounts = {
    easy: solvedProblems.filter(p => p.difficulty === "EASY").length,
    medium: solvedProblems.filter(p => p.difficulty === "MEDIUM").length,
    hard: solvedProblems.filter(p => p.difficulty === "HARD").length,
  };

  // Format skill level for display
  const skillLevelDisplay = userSkillLevel
    ? userSkillLevel.charAt(0) + userSkillLevel.slice(1).toLowerCase()
    : null;

  const prompt = `You are a coding practice advisor. Based on the student's progress, provide personalized recommendations.

Student Progress:
- Assessed Skill Level: ${skillLevelDisplay || "Not assessed yet"}
- Total solved: ${solvedProblems.length} out of ${totalProblems.length} problems
- Easy: ${difficultyCounts.easy}, Medium: ${difficultyCounts.medium}, Hard: ${difficultyCounts.hard}
- Topics practiced: ${Object.entries(tagCounts).map(([tag, count]) => `${tag}(${count})`).join(", ") || "None yet"}

Provide:
1. **Skill Level**: ${skillLevelDisplay || "Not assessed"} ${solvedProblems.length > 0 ? `(${solvedProblems.length} problems solved)` : ""}
2. **Focus Areas**: 2-3 topics they should practice more based on their level
3. **Next Steps**: Specific advice on what difficulty/topics to tackle next
4. **Motivation**: An encouraging message

Keep it concise and actionable. Be encouraging but honest.`;

  try {
    const result = await geminiModel.generateContent(prompt);
    return result.response.text();
  } catch (error: any) {
    console.error("AI Recommendations error:", error);
    // Return fallback recommendations based on actual stats
    const total = solvedProblems.length;
    const totalAvailable = totalProblems.length;

    // Use user's assessed skill level if available, otherwise calculate from progress
    let displayLevel = skillLevelDisplay;
    if (!displayLevel) {
      if (total >= 50 || (total >= 20 && difficultyCounts.hard >= 5)) {
        displayLevel = "Advanced";
      } else if (total >= 10 || difficultyCounts.medium >= 3) {
        displayLevel = "Intermediate";
      } else {
        displayLevel = "Beginner";
      }
    }

    // Find topics the user hasn't practiced much by checking all available tags
    const allTags = new Set(totalProblems.flatMap(p => p.tags));
    const unsolvedTags = [...allTags].filter(tag => !tagCounts[tag] || tagCounts[tag] < 2);
    const focusAreas = unsolvedTags.slice(0, 3).join(", ") || Object.keys(tagCounts).slice(0, 3).join(", ") || "Arrays, Strings, Hash Tables";

    // Next steps based on skill level
    let nextSteps = "Start with Easy problems to build your foundation.";
    if (userSkillLevel === "EXPERT" || userSkillLevel === "ADVANCED") {
      nextSteps = "Focus on Hard problems and system design to sharpen your skills.";
    } else if (userSkillLevel === "INTERMEDIATE") {
      nextSteps = "Tackle Medium problems and start attempting Hard ones.";
    } else if (difficultyCounts.easy >= 10 && difficultyCounts.medium < 10) {
      nextSteps = "You've built a good foundation! Start tackling Medium problems to level up.";
    } else if (difficultyCounts.medium >= 10) {
      nextSteps = "Great progress on Medium! Try some Hard problems to master advanced concepts.";
    } else if (total > 0) {
      nextSteps = "Keep solving more Easy problems and gradually add Medium ones.";
    }

    return `**Skill Level**: ${displayLevel}${userSkillLevel ? " (Assessed)" : " (Based on progress)"} — ${total} out of ${totalAvailable} problems solved${total > 0 ? ` (${difficultyCounts.easy} Easy, ${difficultyCounts.medium} Medium, ${difficultyCounts.hard} Hard)` : ""}

**Focus Areas**: ${focusAreas}

**Next Steps**: ${nextSteps}

**Motivation**: ${total === 0 ? "Every expert was once a beginner. Start with your first problem today!" : "Keep practicing consistently - every problem solved makes you a better developer!"}`;
  }
}

export async function getDailyChallenge(
  solvedProblems: string[],
  availableProblems: { id: string; title: string; difficulty: string; tags: string[] }[]
) {
  const unsolvedProblems = availableProblems.filter(p => !solvedProblems.includes(p.id));

  if (unsolvedProblems.length === 0) {
    return { suggestion: "You've solved all available problems! Amazing work!", problemId: null, problem: null };
  }

  // Fallback: Pick a random problem weighted by difficulty
  const pickRandomProblem = () => {
    // Prefer medium difficulty for daily challenge
    const mediumProblems = unsolvedProblems.filter(p => p.difficulty === "MEDIUM");
    const easyProblems = unsolvedProblems.filter(p => p.difficulty === "EASY");
    const pool = mediumProblems.length > 0 ? mediumProblems : easyProblems.length > 0 ? easyProblems : unsolvedProblems;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  try {
    const prompt = `Pick ONE problem from this list as today's challenge. Consider variety in difficulty and topics.

Available problems:
${unsolvedProblems.slice(0, 10).map(p => `- ${p.title} (${p.difficulty}) [${p.tags.join(", ")}]`).join("\n")}

Respond with ONLY the exact problem title, nothing else.`;

    const result = await geminiModel.generateContent(prompt);
    const suggestedTitle = result.response.text().trim();

    const matchedProblem = unsolvedProblems.find(p =>
      p.title.toLowerCase().includes(suggestedTitle.toLowerCase()) ||
      suggestedTitle.toLowerCase().includes(p.title.toLowerCase())
    );

    return {
      suggestion: matchedProblem ? `Today's challenge: ${matchedProblem.title}` : suggestedTitle,
      problemId: matchedProblem?.id || null,
      problem: matchedProblem || null,
    };
  } catch (error: any) {
    console.error("AI Daily Challenge error:", error);
    // Fallback to random selection
    const randomProblem = pickRandomProblem();
    return {
      suggestion: `Today's challenge: ${randomProblem.title}`,
      problemId: randomProblem.id,
      problem: randomProblem,
    };
  }
}

export async function debugCode(userCode: string, language: string, error: string) {
  const prompt = `Help debug this code that produced an error.

Code (${language}):
\`\`\`${language.toLowerCase()}
${userCode}
\`\`\`

Error: ${error}

Provide:
1. **Issue**: What's causing the error (1 sentence)
2. **Fix**: How to fix it (be specific)
3. **Tip**: A related best practice

Keep it brief and helpful.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

// Job-related AI functions

export interface UserProfile {
  username: string;
  solvedProblems: { title: string; difficulty: string }[];
  githubRepos: { repoName: string; language: string | null; stars: number; description: string | null }[];
  stats: { total: number; easy: number; medium: number; hard: number };
}

export interface JobData {
  title: string;
  companyName: string;
  description: string;
  location: string;
  type: string;
  workMode: string;
  experienceLevel: string;
  minExperience: number;
  maxExperience: number | null;
  salary: string | null;
  skills: string[];
  requirements: string[];
  benefits: string[];
}

export async function analyzeJobMatch(job: JobData, userProfile: UserProfile) {
  const prompt = `You are a career advisor analyzing job fit. Analyze how well this candidate matches the job.

**Job Details:**
- Title: ${job.title}
- Company: ${job.companyName}
- Location: ${job.location}
- Type: ${job.type.replace("_", " ")}
- Work Mode: ${job.workMode}
- Experience Required: ${job.minExperience}-${job.maxExperience || job.minExperience + 2} years
- Required Skills: ${job.skills.join(", ")}
- Requirements: ${job.requirements.join("; ")}

**Candidate Profile:**
- DSA Problems Solved: ${userProfile.stats.total} (Easy: ${userProfile.stats.easy}, Medium: ${userProfile.stats.medium}, Hard: ${userProfile.stats.hard})
- GitHub Projects: ${userProfile.githubRepos.map(r => `${r.repoName} (${r.language || "N/A"}, ${r.stars} stars)`).join(", ") || "None synced"}
- Languages from Projects: ${[...new Set(userProfile.githubRepos.map(r => r.language).filter(Boolean))].join(", ") || "Unknown"}

Provide a brief analysis:
1. **Match Score**: X/100 (be realistic based on visible data)
2. **Strengths**: 2-3 bullet points on why they could be a good fit
3. **Gaps**: 2-3 areas they should work on
4. **Verdict**: One sentence summary

Be encouraging but realistic. If limited data, acknowledge it.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function getApplicationTips(job: JobData, userProfile: UserProfile) {
  const prompt = `You are a career coach helping someone apply for a job in India.

**Job:** ${job.title} at ${job.companyName}
**Location:** ${job.location}
**Required Skills:** ${job.skills.join(", ")}

**Candidate:**
- ${userProfile.stats.total} DSA problems solved
- GitHub projects: ${userProfile.githubRepos.slice(0, 3).map(r => r.repoName).join(", ") || "None"}

Provide 4-5 specific, actionable tips for this application:
- What to highlight in the resume/cover letter
- How to prepare for the interview
- What projects to showcase
- Any red flags to address

Keep each tip to 1-2 sentences. Be specific to this role.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function analyzeSkillsGap(job: JobData, userProfile: UserProfile) {
  const prompt = `Analyze the skills gap between a candidate and a job requirement.

**Required Skills for ${job.title}:**
${job.skills.map(s => `- ${s}`).join("\n")}

**Requirements:**
${job.requirements.map(r => `- ${r}`).join("\n")}

**Candidate's Demonstrated Skills:**
- DSA: ${userProfile.stats.total} problems (${userProfile.stats.hard} hard problems shows strong problem-solving)
- GitHub Languages: ${[...new Set(userProfile.githubRepos.map(r => r.language).filter(Boolean))].join(", ") || "Unknown"}
- Projects: ${userProfile.githubRepos.map(r => r.repoName).join(", ") || "None visible"}

Provide:
1. **Skills You Have**: List matching skills with brief evidence
2. **Skills to Learn**: List missing skills with priority (High/Medium/Low)
3. **Quick Wins**: 2-3 things they can learn/do in 1-2 weeks to improve chances
4. **Learning Path**: Brief roadmap to fill the gaps

Be specific and actionable.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function generateInterviewQuestions(job: JobData) {
  const prompt = `Generate likely interview questions for this position.

**Position:** ${job.title} at ${job.companyName}
**Type:** ${job.type.replace("_", " ")}
**Experience Level:** ${job.experienceLevel}
**Required Skills:** ${job.skills.join(", ")}

Generate 8-10 questions across categories:
1. **Technical** (3-4 questions): Based on required skills
2. **DSA/Problem Solving** (2 questions): Coding-style questions
3. **System Design** (1-2 questions): If senior role
4. **Behavioral** (2-3 questions): Culture fit, past experience

For each question, add a brief hint on how to approach it.
Format clearly with categories as headers.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function generateCoverLetter(job: JobData, userProfile: UserProfile, additionalContext?: string) {
  const prompt = `Write a compelling cover letter for this job application.

**Job:** ${job.title} at ${job.companyName}
**Location:** ${job.location}
**Key Skills:** ${job.skills.slice(0, 5).join(", ")}

**Candidate:**
- Username: ${userProfile.username}
- DSA Skills: ${userProfile.stats.total} problems solved (${userProfile.stats.hard} hard)
- Projects: ${userProfile.githubRepos.slice(0, 3).map(r => `${r.repoName} - ${r.description || r.language}`).join("; ") || "Not specified"}
${additionalContext ? `- Additional Info: ${additionalContext}` : ""}

Write a professional, concise cover letter (200-250 words):
- Opening: Hook with enthusiasm and relevance
- Body: Connect their skills to job requirements
- Close: Express interest and call to action

Tone: Professional but personable. Indian job market context.
Do NOT use placeholder brackets like [Your Name] - use the username provided.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}
