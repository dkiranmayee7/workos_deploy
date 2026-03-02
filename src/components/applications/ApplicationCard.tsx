"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  IconUser,
  IconMail,
  IconBrandGithub,
  IconClock,
  IconBriefcase,
  IconCheck,
  IconX,
  IconStar,
  IconEye,
  IconCalendar,
  IconNotes,
} from "@tabler/icons-react";

export interface ApplicationData {
  id: string;
  status: string;
  appliedAt: string;
  coverLetter?: string | null;
  interviewDate?: string | null;
  interviewNotes?: string | null;
  notesCount?: number;
  solvedProblems?: number;
  user: {
    id: string;
    username: string;
    email: string;
    skillLevel?: string | null;
    assessmentScore?: number | null;
    githubUsername?: string | null;
  };
  job: {
    id: string;
    title: string;
  };
}

interface ApplicationCardProps {
  application: ApplicationData;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onViewDetails: (application: ApplicationData) => void;
  onUpdateStatus: (id: string, status: string) => void;
}

export function ApplicationCard({
  application,
  isSelected,
  onSelect,
  onViewDetails,
  onUpdateStatus,
}: ApplicationCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";
      case "REVIEWED":
        return "bg-blue-100 text-blue-700";
      case "ACCEPTED":
        return "bg-green-100 text-green-700";
      case "REJECTED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getSkillLevelColor = (level?: string | null) => {
    switch (level) {
      case "BEGINNER":
        return "bg-green-100 text-green-700";
      case "INTERMEDIATE":
        return "bg-blue-100 text-blue-700";
      case "ADVANCED":
        return "bg-purple-100 text-purple-700";
      case "EXPERT":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const hasInterview = !!application.interviewDate;
  const interviewDate = hasInterview
    ? new Date(application.interviewDate!)
    : null;
  const isInterviewUpcoming = interviewDate && interviewDate > new Date();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`p-6 hover:bg-gray-50 transition-colors cursor-pointer ${
        isSelected ? "bg-[#800020]/5 border-l-4 border-l-[#800020]" : ""
      }`}
      onClick={() => onViewDetails(application)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          {/* Checkbox */}
          <div
            className="flex-shrink-0 pt-1"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(application.id);
            }}
          >
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => {}}
              className="h-5 w-5 rounded border-gray-300 text-[#800020] focus:ring-[#800020]/50 cursor-pointer"
            />
          </div>

          {/* Avatar */}
          <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
            <IconUser className="h-6 w-6 text-gray-500" />
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <h3 className="font-semibold text-gray-900">
                {application.user.username}
              </h3>
              <span
                className={`text-xs px-2 py-0.5 rounded font-medium ${getStatusColor(
                  application.status
                )}`}
              >
                {application.status}
              </span>
              {application.user.skillLevel && (
                <span
                  className={`text-xs px-2 py-0.5 rounded font-medium ${getSkillLevelColor(
                    application.user.skillLevel
                  )}`}
                >
                  {application.user.skillLevel}
                </span>
              )}
              {application.user.assessmentScore !== undefined &&
                application.user.assessmentScore !== null && (
                  <span className="text-xs px-2 py-0.5 rounded font-medium bg-[#800020]/10 text-[#800020]">
                    Score: {application.user.assessmentScore}
                  </span>
                )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-2">
              <span className="flex items-center gap-1">
                <IconMail className="h-4 w-4" />
                {application.user.email}
              </span>
              {application.user.githubUsername && (
                <a
                  href={`https://github.com/${application.user.githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-gray-700 hover:text-[#800020] transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <IconBrandGithub className="h-4 w-4" />
                  {application.user.githubUsername}
                </a>
              )}
              <span className="flex items-center gap-1">
                <IconClock className="h-4 w-4" />
                Applied {new Date(application.appliedAt).toLocaleDateString()}
              </span>
            </div>

            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <IconBriefcase className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Applied for:</span>
                <Link
                  href={`/jobs/${application.job.id}`}
                  className="text-[#800020] hover:underline font-medium"
                  onClick={(e) => e.stopPropagation()}
                >
                  {application.job.title}
                </Link>
              </div>

              {application.solvedProblems !== undefined &&
                application.solvedProblems > 0 && (
                  <span className="text-gray-500">
                    {application.solvedProblems} problems solved
                  </span>
                )}

              {application.notesCount !== undefined &&
                application.notesCount > 0 && (
                  <span className="flex items-center gap-1 text-gray-500">
                    <IconNotes className="h-4 w-4" />
                    {application.notesCount} note
                    {application.notesCount > 1 ? "s" : ""}
                  </span>
                )}
            </div>

            {hasInterview && (
              <div
                className={`mt-2 inline-flex items-center gap-1.5 text-sm px-2 py-1 rounded ${
                  isInterviewUpcoming
                    ? "bg-[#800020]/10 text-[#800020]"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <IconCalendar className="h-4 w-4" />
                Interview:{" "}
                {interviewDate!.toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div
          className="flex items-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onViewDetails(application)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="View Details"
          >
            <IconEye className="h-5 w-5" />
          </button>

          {application.status === "PENDING" && (
            <>
              <button
                onClick={() => onUpdateStatus(application.id, "REVIEWED")}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Mark as Reviewed"
              >
                <IconStar className="h-5 w-5" />
              </button>
              <button
                onClick={() => onUpdateStatus(application.id, "ACCEPTED")}
                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Accept"
              >
                <IconCheck className="h-5 w-5" />
              </button>
              <button
                onClick={() => onUpdateStatus(application.id, "REJECTED")}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Reject"
              >
                <IconX className="h-5 w-5" />
              </button>
            </>
          )}

          {application.status === "REVIEWED" && (
            <>
              <button
                onClick={() => onUpdateStatus(application.id, "ACCEPTED")}
                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Accept"
              >
                <IconCheck className="h-5 w-5" />
              </button>
              <button
                onClick={() => onUpdateStatus(application.id, "REJECTED")}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Reject"
              >
                <IconX className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
