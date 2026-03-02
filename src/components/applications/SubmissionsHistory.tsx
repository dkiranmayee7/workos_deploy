"use client";

import Link from "next/link";
import {
  IconCheck,
  IconX,
  IconClock,
  IconCpu,
  IconDatabase,
} from "@tabler/icons-react";

interface Submission {
  id: string;
  status: string;
  runtime?: number | null;
  memory?: number | null;
  submittedAt: string;
  problem: {
    id: string;
    title: string;
    slug: string;
    difficulty: string;
  };
}

interface SubmissionsHistoryProps {
  submissions: Submission[];
}

export function SubmissionsHistory({ submissions }: SubmissionsHistoryProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "ACCEPTED":
        return <IconCheck className="h-4 w-4 text-green-600" />;
      case "WRONG_ANSWER":
        return <IconX className="h-4 w-4 text-red-600" />;
      case "TIME_LIMIT":
        return <IconClock className="h-4 w-4 text-yellow-600" />;
      case "RUNTIME_ERROR":
        return <IconX className="h-4 w-4 text-orange-600" />;
      default:
        return <IconClock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACCEPTED":
        return "text-green-600";
      case "WRONG_ANSWER":
        return "text-red-600";
      case "TIME_LIMIT":
        return "text-yellow-600";
      case "RUNTIME_ERROR":
        return "text-orange-600";
      default:
        return "text-gray-600";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "EASY":
        return "text-green-600 bg-green-50";
      case "MEDIUM":
        return "text-yellow-600 bg-yellow-50";
      case "HARD":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const formatStatus = (status: string) => {
    return status
      .split("_")
      .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
      .join(" ");
  };

  if (submissions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <IconClock className="h-8 w-8 mx-auto mb-2 text-gray-300" />
        <p>No submissions yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <IconCpu className="h-4 w-4" />
        Recent Submissions
      </h3>
      <div className="space-y-2">
        {submissions.map((submission) => (
          <div
            key={submission.id}
            className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center justify-between mb-1">
              <Link
                href={`/problems/${submission.problem.slug}`}
                className="font-medium text-gray-900 hover:text-[#800020] transition-colors text-sm"
              >
                {submission.problem.title}
              </Link>
              <span
                className={`text-xs px-2 py-0.5 rounded font-medium ${getDifficultyColor(
                  submission.problem.difficulty
                )}`}
              >
                {submission.problem.difficulty}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                {getStatusIcon(submission.status)}
                <span className={getStatusColor(submission.status)}>
                  {formatStatus(submission.status)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {submission.runtime !== null &&
                  submission.runtime !== undefined && (
                    <span className="flex items-center gap-1">
                      <IconClock className="h-3 w-3" />
                      {submission.runtime}ms
                    </span>
                  )}
                {submission.memory !== null &&
                  submission.memory !== undefined && (
                    <span className="flex items-center gap-1">
                      <IconDatabase className="h-3 w-3" />
                      {(submission.memory / 1024).toFixed(1)}MB
                    </span>
                  )}
                <span>
                  {new Date(submission.submittedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
