"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  IconUser,
  IconBrandGithub,
  IconCalendar,
  IconCheck,
  IconX,
  IconStar,
  IconEye,
} from "@tabler/icons-react";
import { ApplicationData } from "./ApplicationCard";

interface ApplicationCompactRowProps {
  application: ApplicationData;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onViewDetails: (application: ApplicationData) => void;
  onUpdateStatus: (id: string, status: string) => void;
}

export function ApplicationCompactRow({
  application,
  isSelected,
  onSelect,
  onViewDetails,
  onUpdateStatus,
}: ApplicationCompactRowProps) {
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

  const hasInterview = !!application.interviewDate;

  return (
    <motion.tr
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`hover:bg-gray-50 transition-colors ${
        isSelected ? "bg-[#800020]/5" : ""
      }`}
    >
      {/* Checkbox */}
      <td className="px-4 py-3 w-12">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(application.id)}
          className="h-4 w-4 rounded border-gray-300 text-[#800020] focus:ring-[#800020]/50 cursor-pointer"
        />
      </td>

      {/* Candidate */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
            <IconUser className="h-4 w-4 text-gray-500" />
          </div>
          <div className="min-w-0">
            <button
              onClick={() => onViewDetails(application)}
              className="font-medium text-gray-900 hover:text-[#800020] truncate block text-left"
            >
              {application.user.username}
            </button>
            <span className="text-xs text-gray-500 truncate block">
              {application.user.email}
            </span>
          </div>
        </div>
      </td>

      {/* Job */}
      <td className="px-4 py-3">
        <Link
          href={`/jobs/${application.job.id}`}
          className="text-sm text-[#800020] hover:underline truncate block max-w-[200px]"
        >
          {application.job.title}
        </Link>
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        <span
          className={`inline-flex text-xs px-2 py-0.5 rounded font-medium ${getStatusColor(
            application.status
          )}`}
        >
          {application.status}
        </span>
      </td>

      {/* Score */}
      <td className="px-4 py-3 text-center">
        {application.user.assessmentScore !== undefined &&
        application.user.assessmentScore !== null ? (
          <span className="text-sm font-medium text-gray-900">
            {application.user.assessmentScore}
          </span>
        ) : (
          <span className="text-xs text-gray-400">-</span>
        )}
      </td>

      {/* Applied */}
      <td className="px-4 py-3 text-sm text-gray-500">
        {new Date(application.appliedAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })}
      </td>

      {/* Interview */}
      <td className="px-4 py-3">
        {hasInterview ? (
          <span className="inline-flex items-center gap-1 text-xs text-[#800020]">
            <IconCalendar className="h-3 w-3" />
            {new Date(application.interviewDate!).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        ) : (
          <span className="text-xs text-gray-400">-</span>
        )}
      </td>

      {/* GitHub */}
      <td className="px-4 py-3">
        {application.user.githubUsername ? (
          <a
            href={`https://github.com/${application.user.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-700 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <IconBrandGithub className="h-4 w-4" />
          </a>
        ) : (
          <span className="text-xs text-gray-300">-</span>
        )}
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-1">
          <button
            onClick={() => onViewDetails(application)}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
            title="View Details"
          >
            <IconEye className="h-4 w-4" />
          </button>

          {application.status === "PENDING" && (
            <>
              <button
                onClick={() => onUpdateStatus(application.id, "REVIEWED")}
                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="Mark as Reviewed"
              >
                <IconStar className="h-4 w-4" />
              </button>
              <button
                onClick={() => onUpdateStatus(application.id, "ACCEPTED")}
                className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                title="Accept"
              >
                <IconCheck className="h-4 w-4" />
              </button>
              <button
                onClick={() => onUpdateStatus(application.id, "REJECTED")}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                title="Reject"
              >
                <IconX className="h-4 w-4" />
              </button>
            </>
          )}

          {application.status === "REVIEWED" && (
            <>
              <button
                onClick={() => onUpdateStatus(application.id, "ACCEPTED")}
                className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                title="Accept"
              >
                <IconCheck className="h-4 w-4" />
              </button>
              <button
                onClick={() => onUpdateStatus(application.id, "REJECTED")}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                title="Reject"
              >
                <IconX className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </td>
    </motion.tr>
  );
}
