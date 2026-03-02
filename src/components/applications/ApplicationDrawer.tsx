"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  IconX,
  IconCalendar,
  IconCheck,
  IconStar,
  IconExternalLink,
  IconFileText,
  IconLoader2,
} from "@tabler/icons-react";
import toast from "react-hot-toast";
import { CandidateProfileCard } from "./CandidateProfileCard";
import { SubmissionsHistory } from "./SubmissionsHistory";
import { GitHubProfile } from "./GitHubProfile";
import { NotesSection } from "./NotesSection";
import { InterviewScheduler } from "./InterviewScheduler";
import { DrawerSkeleton } from "./ApplicationSkeleton";

interface ApplicationDrawerProps {
  applicationId: string | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusUpdate: (id: string, status: string) => void;
}

interface CandidateData {
  candidate: {
    id: string;
    username: string;
    email: string;
    skillLevel?: string | null;
    assessmentScore?: number | null;
    assessmentTakenAt?: string | null;
    githubUsername?: string | null;
    memberSince: string;
  };
  application: {
    id: string;
    status: string;
    appliedAt: string;
    coverLetter?: string | null;
    interviewDate?: string | null;
    interviewNotes?: string | null;
    jobTitle: string;
  };
  stats: {
    totalSubmissions: number;
    acceptedSubmissions: number;
    solvedProblems: number;
    successRate: number;
    difficultyBreakdown: {
      EASY: number;
      MEDIUM: number;
      HARD: number;
    };
  };
  recentSubmissions: Array<{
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
  }>;
  githubRepos: Array<{
    id: string;
    repoName: string;
    description?: string | null;
    stars: number;
    forks: number;
    language?: string | null;
    url: string;
  }>;
  otherApplications: Array<{
    id: string;
    status: string;
    appliedAt: string;
    jobTitle: string;
    jobId: string;
  }>;
}

interface Note {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  author: {
    id: string;
    username: string;
    email: string;
  };
}

export function ApplicationDrawer({
  applicationId,
  isOpen,
  onClose,
  onStatusUpdate,
}: ApplicationDrawerProps) {
  const [data, setData] = useState<CandidateData | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [notesLoading, setNotesLoading] = useState(false);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "profile" | "submissions" | "github" | "notes"
  >("profile");

  const fetchCandidateData = useCallback(async () => {
    if (!applicationId) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/applications/${applicationId}/candidate`);
      if (res.ok) {
        const candidateData = await res.json();
        setData(candidateData);
      } else {
        toast.error("Failed to load candidate details");
      }
    } catch (error) {
      toast.error("Failed to load candidate details");
    } finally {
      setLoading(false);
    }
  }, [applicationId]);

  const fetchNotes = useCallback(async () => {
    if (!applicationId) return;

    setNotesLoading(true);
    try {
      const res = await fetch(`/api/applications/${applicationId}/notes`);
      if (res.ok) {
        const notesData = await res.json();
        setNotes(notesData);
      }
    } catch (error) {
      console.error("Failed to fetch notes:", error);
    } finally {
      setNotesLoading(false);
    }
  }, [applicationId]);

  useEffect(() => {
    if (isOpen && applicationId) {
      fetchCandidateData();
      fetchNotes();
      setActiveTab("profile");
    }
  }, [isOpen, applicationId, fetchCandidateData, fetchNotes]);

  const handleStatusUpdate = async (status: string) => {
    if (!applicationId) return;
    onStatusUpdate(applicationId, status);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "REVIEWED":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "ACCEPTED":
        return "bg-green-100 text-green-700 border-green-200";
      case "REJECTED":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-40"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-xl bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Candidate Details
                </h2>
                {data && (
                  <p className="text-sm text-gray-500">
                    Applied for {data.application.jobTitle}
                  </p>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <IconX className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <DrawerSkeleton />
              ) : data ? (
                <div className="p-6 space-y-6">
                  {/* Status & Actions */}
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <span
                      className={`px-3 py-1.5 rounded-lg border text-sm font-medium ${getStatusColor(
                        data.application.status
                      )}`}
                    >
                      {data.application.status}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowInterviewModal(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <IconCalendar className="h-4 w-4" />
                        {data.application.interviewDate
                          ? "Edit Interview"
                          : "Schedule"}
                      </button>
                      {data.application.status !== "ACCEPTED" && (
                        <button
                          onClick={() => handleStatusUpdate("ACCEPTED")}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors"
                        >
                          <IconCheck className="h-4 w-4" />
                          Accept
                        </button>
                      )}
                      {data.application.status === "PENDING" && (
                        <button
                          onClick={() => handleStatusUpdate("REVIEWED")}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
                        >
                          <IconStar className="h-4 w-4" />
                          Review
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Interview info */}
                  {data.application.interviewDate && (
                    <div className="bg-[#800020]/5 border border-[#800020]/20 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-[#800020] mb-1">
                        <IconCalendar className="h-4 w-4" />
                        <span className="font-medium text-sm">
                          Interview Scheduled
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">
                        {new Date(
                          data.application.interviewDate
                        ).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </p>
                      {data.application.interviewNotes && (
                        <p className="text-sm text-gray-500 mt-1">
                          {data.application.interviewNotes}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Tabs */}
                  <div className="border-b border-gray-200">
                    <nav className="flex gap-6">
                      {(
                        [
                          { key: "profile", label: "Profile" },
                          { key: "submissions", label: "Submissions" },
                          { key: "github", label: "GitHub" },
                          { key: "notes", label: `Notes (${notes.length})` },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.key}
                          onClick={() => setActiveTab(tab.key)}
                          className={`pb-3 text-sm font-medium transition-colors relative ${
                            activeTab === tab.key
                              ? "text-[#800020]"
                              : "text-gray-500 hover:text-gray-700"
                          }`}
                        >
                          {tab.label}
                          {activeTab === tab.key && (
                            <motion.div
                              layoutId="activeTab"
                              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#800020]"
                            />
                          )}
                        </button>
                      ))}
                    </nav>
                  </div>

                  {/* Tab content */}
                  <div className="min-h-[300px]">
                    {activeTab === "profile" && (
                      <div className="space-y-6">
                        <CandidateProfileCard
                          candidate={data.candidate}
                          stats={data.stats}
                        />

                        {/* Cover letter */}
                        {data.application.coverLetter && (
                          <div className="space-y-2">
                            <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                              <IconFileText className="h-4 w-4" />
                              Cover Letter
                            </h3>
                            <div className="bg-gray-50 rounded-lg p-4">
                              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                                {data.application.coverLetter}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Other applications */}
                        {data.otherApplications.length > 0 && (
                          <div className="space-y-2">
                            <h3 className="text-sm font-semibold text-gray-700">
                              Other Applications from this Candidate
                            </h3>
                            <div className="space-y-2">
                              {data.otherApplications.map((app) => (
                                <div
                                  key={app.id}
                                  className="bg-gray-50 rounded-lg p-3 flex items-center justify-between"
                                >
                                  <div>
                                    <p className="font-medium text-gray-900 text-sm">
                                      {app.jobTitle}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      Applied{" "}
                                      {new Date(
                                        app.appliedAt
                                      ).toLocaleDateString()}
                                    </p>
                                  </div>
                                  <span
                                    className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(
                                      app.status
                                    )}`}
                                  >
                                    {app.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === "submissions" && (
                      <SubmissionsHistory
                        submissions={data.recentSubmissions}
                      />
                    )}

                    {activeTab === "github" && (
                      <GitHubProfile
                        repos={data.githubRepos}
                        githubUsername={data.candidate.githubUsername || ""}
                      />
                    )}

                    {activeTab === "notes" && (
                      <NotesSection
                        applicationId={applicationId!}
                        notes={notes}
                        onNotesChange={fetchNotes}
                      />
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-6 text-center text-gray-500">
                  Failed to load candidate details
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 p-4 flex items-center justify-between">
              <a
                href={
                  data
                    ? `/profile/${data.candidate.username}`
                    : "#"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-[#800020] transition-colors"
              >
                <IconExternalLink className="h-4 w-4" />
                View Full Profile
              </a>
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>

            {/* Interview modal */}
            {data && (
              <InterviewScheduler
                applicationId={applicationId!}
                currentDate={data.application.interviewDate}
                currentNotes={data.application.interviewNotes}
                isOpen={showInterviewModal}
                onClose={() => setShowInterviewModal(false)}
                onUpdate={() => {
                  fetchCandidateData();
                }}
              />
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
