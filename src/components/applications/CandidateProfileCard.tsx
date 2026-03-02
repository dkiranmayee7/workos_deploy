"use client";

import {
  IconUser,
  IconMail,
  IconBrandGithub,
  IconCalendar,
  IconTrophy,
  IconCode,
  IconChartBar,
} from "@tabler/icons-react";

interface CandidateData {
  id: string;
  username: string;
  email: string;
  skillLevel?: string | null;
  assessmentScore?: number | null;
  assessmentTakenAt?: string | null;
  githubUsername?: string | null;
  memberSince: string;
}

interface CandidateStats {
  totalSubmissions: number;
  acceptedSubmissions: number;
  solvedProblems: number;
  successRate: number;
  difficultyBreakdown: {
    EASY: number;
    MEDIUM: number;
    HARD: number;
  };
}

interface CandidateProfileCardProps {
  candidate: CandidateData;
  stats: CandidateStats;
}

export function CandidateProfileCard({
  candidate,
  stats,
}: CandidateProfileCardProps) {
  const getSkillLevelColor = (level?: string | null) => {
    switch (level) {
      case "BEGINNER":
        return "bg-green-100 text-green-700 border-green-200";
      case "INTERMEDIATE":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "ADVANCED":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "EXPERT":
        return "bg-amber-100 text-amber-700 border-amber-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
          <IconUser className="h-8 w-8 text-gray-500" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold text-gray-900 truncate">
            {candidate.username}
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <IconMail className="h-4 w-4" />
            <span className="truncate">{candidate.email}</span>
          </div>
          {candidate.githubUsername && (
            <a
              href={`https://github.com/${candidate.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#800020] mt-1 transition-colors"
            >
              <IconBrandGithub className="h-4 w-4" />
              <span>{candidate.githubUsername}</span>
            </a>
          )}
          <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
            <IconCalendar className="h-4 w-4" />
            <span>
              Member since{" "}
              {new Date(candidate.memberSince).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Skill Level & Assessment */}
      <div className="flex flex-wrap gap-3">
        {candidate.skillLevel && (
          <div
            className={`px-3 py-1.5 rounded-lg border text-sm font-medium ${getSkillLevelColor(
              candidate.skillLevel
            )}`}
          >
            {candidate.skillLevel}
          </div>
        )}
        {candidate.assessmentScore !== undefined &&
          candidate.assessmentScore !== null && (
            <div className="px-3 py-1.5 rounded-lg border border-[#800020]/20 bg-[#800020]/10 text-[#800020] text-sm font-medium flex items-center gap-1.5">
              <IconTrophy className="h-4 w-4" />
              Assessment Score: {candidate.assessmentScore}
            </div>
          )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-gray-900">
            {stats.solvedProblems}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">Problems Solved</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-gray-900">
            {stats.totalSubmissions}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">Submissions</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-green-600">
            {stats.successRate}%
          </div>
          <div className="text-xs text-gray-500 mt-0.5">Success Rate</div>
        </div>
      </div>

      {/* Difficulty Breakdown */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <IconChartBar className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">
            Problems by Difficulty
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-green-600 font-medium">Easy</span>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full"
                  style={{
                    width: `${
                      stats.solvedProblems > 0
                        ? (stats.difficultyBreakdown.EASY /
                            stats.solvedProblems) *
                          100
                        : 0
                    }%`,
                  }}
                />
              </div>
              <span className="text-sm text-gray-600 w-8 text-right">
                {stats.difficultyBreakdown.EASY}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-yellow-600 font-medium">Medium</span>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-500 rounded-full"
                  style={{
                    width: `${
                      stats.solvedProblems > 0
                        ? (stats.difficultyBreakdown.MEDIUM /
                            stats.solvedProblems) *
                          100
                        : 0
                    }%`,
                  }}
                />
              </div>
              <span className="text-sm text-gray-600 w-8 text-right">
                {stats.difficultyBreakdown.MEDIUM}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-red-600 font-medium">Hard</span>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500 rounded-full"
                  style={{
                    width: `${
                      stats.solvedProblems > 0
                        ? (stats.difficultyBreakdown.HARD /
                            stats.solvedProblems) *
                          100
                        : 0
                    }%`,
                  }}
                />
              </div>
              <span className="text-sm text-gray-600 w-8 text-right">
                {stats.difficultyBreakdown.HARD}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
