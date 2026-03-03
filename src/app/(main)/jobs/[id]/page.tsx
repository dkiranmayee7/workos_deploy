"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  IconBriefcase,
  IconMapPin,
  IconCoin,
  IconClock,
  IconSend,
  IconSparkles,
  IconX,
  IconTarget,
  IconBulb,
  IconCode,
  IconMessageQuestion,
  IconFileText,
  IconLoader2,
  IconCheck,
  IconBuilding,
  IconUsers,
  IconHome,
  IconTrendingUp,
  IconChevronRight,
  IconEdit,
  IconTrash,
  IconEye,
  IconEyeOff,
} from "@tabler/icons-react";
import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";

type AIAction = "match" | "tips" | "skills" | "interview" | "cover-letter";

interface CurrentUser {
  id: string;
  role: string;
  username: string;
}

const getCompanyInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const getCompanyColor = (name: string) => {
  const colors = [
    { bg: "bg-blue-500", text: "text-white" },
    { bg: "bg-green-500", text: "text-white" },
    { bg: "bg-purple-500", text: "text-white" },
    { bg: "bg-orange-500", text: "text-white" },
    { bg: "bg-pink-500", text: "text-white" },
    { bg: "bg-indigo-500", text: "text-white" },
    { bg: "bg-teal-500", text: "text-white" },
    { bg: "bg-red-500", text: "text-white" },
    { bg: "bg-cyan-500", text: "text-white" },
    { bg: "bg-amber-500", text: "text-white" },
  ];
  const index = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
  return colors[index];
};

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [isApplying, setIsApplying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [aiLoading, setAILoading] = useState(false);
  const [activeAction, setActiveAction] = useState<AIAction | null>(null);
  const [aiResponse, setAIResponse] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTogglingStatus, setIsTogglingStatus] = useState(false);

  useEffect(() => {
    fetchJob();
    fetchCurrentUser();
  }, [params.id]);

  const fetchCurrentUser = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data);
      }
    } catch (error) {
      console.error("Failed to fetch current user");
    }
  };

  const fetchJob = async () => {
    try {
      const res = await fetch(`/api/jobs/${params.id}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setJob(data);
    } catch (error) {
      toast.error("Job not found");
      router.push("/jobs");
    } finally {
      setLoading(false);
    }
  };

  const isJobOwner = currentUser && job?.company?.id === currentUser.id;

  const handleToggleJobStatus = async () => {
    if (!job) return;
    setIsTogglingStatus(true);
    try {
      const res = await fetch(`/api/jobs/${job.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !job.isActive }),
      });
      if (!res.ok) throw new Error();
      setJob({ ...job, isActive: !job.isActive });
      toast.success(job.isActive ? "Job deactivated" : "Job activated");
    } catch (error) {
      toast.error("Failed to update job status");
    } finally {
      setIsTogglingStatus(false);
    }
  };

  const handleDeleteJob = async () => {
    if (!job || !confirm("Are you sure you want to delete this job? This action cannot be undone.")) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/jobs/${job.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Job deleted successfully");
      router.push("/jobs/manage");
    } catch (error) {
      toast.error("Failed to delete job");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleApply = async () => {
    if (!coverLetter.trim()) {
      toast.error("Please write a cover letter before applying");
      return;
    }
    setIsApplying(true);
    try {
      const res = await fetch("/api/jobs/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: job.id, coverLetter }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Application failed");
        return;
      }
      toast.success("Application submitted successfully!");
      setCoverLetter("");
    } catch (error) {
      toast.error("Failed to apply");
    } finally {
      setIsApplying(false);
    }
  };

  const aiActions = [
    { id: "match" as AIAction, label: "Job Match", icon: IconTarget, description: "See how well you match" },
    { id: "tips" as AIAction, label: "Application Tips", icon: IconBulb, description: "Get personalized advice" },
    { id: "skills" as AIAction, label: "Skills Gap", icon: IconCode, description: "Identify what to learn" },
    { id: "interview" as AIAction, label: "Interview Prep", icon: IconMessageQuestion, description: "Practice questions" },
    { id: "cover-letter" as AIAction, label: "Generate Cover Letter", icon: IconFileText, description: "AI-written cover letter" },
  ];

  const handleAIAction = async (action: AIAction) => {
    setAILoading(true);
    setActiveAction(action);
    setAIResponse(null);
    try {
      const res = await fetch("/api/ai/job-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, job, additionalContext: action === "cover-letter" ? coverLetter : undefined }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAIResponse(data.error || "Something went wrong");
        return;
      }
      const response = data.analysis || data.tips || data.questions || data.coverLetter;
      setAIResponse(response);
      if (action === "cover-letter" && data.coverLetter) {
        setCoverLetter(data.coverLetter);
        toast.success("Cover letter generated!");
      }
    } catch (error) {
      setAIResponse("Failed to get AI response. Please try again.");
    } finally {
      setAILoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gray-200 border-t-[#800020] animate-spin" />
      </div>
    );
  }

  if (!job) return null;

  const workModeIcons: Record<string, typeof IconBuilding> = { ONSITE: IconBuilding, REMOTE: IconHome, HYBRID: IconUsers };
  const WorkModeIcon = workModeIcons[job.workMode] || IconBuilding;

  return (
    <div className="min-h-screen bg-white">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-5xl">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.push(isJobOwner ? "/jobs/manage" : "/jobs")}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8 group"
        >
          <IconChevronRight className="h-4 w-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
          {isJobOwner ? "Back to My Jobs" : "Back to Jobs"}
        </motion.button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="relative rounded-2xl border border-gray-200 bg-white shadow-sm p-8 mb-6 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
            <div className="flex items-start gap-6">
              {(() => {
                const color = getCompanyColor(job.companyName);
                return (
                  <div className={`h-20 w-20 rounded-2xl ${color.bg} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <span className={`text-2xl font-bold ${color.text}`}>
                      {getCompanyInitials(job.companyName)}
                    </span>
                  </div>
                );
              })()}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                    <p className="text-xl text-gray-600">{job.companyName}</p>
                  </div>
                  {job.urgentHiring && (
                    <span className="px-3 py-1 rounded-full bg-[#800020] text-white text-sm font-medium flex items-center gap-1">
                      <IconTrendingUp className="h-4 w-4" />
                      Urgent Hiring
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-4 mt-4 text-gray-500">
                  <span className="flex items-center gap-2"><IconMapPin className="h-4 w-4" />{job.location}</span>
                  <span className="flex items-center gap-2"><WorkModeIcon className="h-4 w-4" />{job.workMode}</span>
                  <span className="flex items-center gap-2"><IconBriefcase className="h-4 w-4" />{job.type.replace("_", " ")}</span>
                  {job.salary && <span className="flex items-center gap-2"><IconCoin className="h-4 w-4" />{job.salary}</span>}
                  <span className="flex items-center gap-2"><IconClock className="h-4 w-4" />{job.minExperience}-{job.maxExperience || job.minExperience + 2} years</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="px-3 py-1 rounded-full border border-gray-200 text-sm text-gray-600">{job.experienceLevel}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#800020]" />About the Role
                </h2>
                <div className="prose prose-sm max-w-none prose-p:text-gray-600 prose-strong:text-gray-900 prose-li:text-gray-600">
                  <ReactMarkdown>{job.description}</ReactMarkdown>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#800020]" />Required Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill: string) => (
                    <span key={skill} className="px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#800020]" />Requirements
                </h2>
                <ul className="space-y-3">
                  {job.requirements.map((req: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600">
                      <IconCheck className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {job.benefits && job.benefits.length > 0 && (
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#800020]" />Benefits
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {job.benefits.map((benefit: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-gray-600">
                        <div className="h-2 w-2 rounded-full bg-gray-300" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {isJobOwner ? (
                <>
                  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6 sticky top-24">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Manage Job</h2>
                    <div className="space-y-3">
                      <Link href={`/applications?jobId=${job.id}`}>
                        <button className="w-full py-3 rounded-xl bg-[#800020] text-white font-medium hover:bg-[#9a1a3a] transition-colors flex items-center justify-center gap-2">
                          <IconUsers className="h-5 w-5" />
                          View Applications ({job.applicationCount || 0})
                        </button>
                      </Link>
                      <Link href={`/jobs/manage/${job.id}/edit`}>
                        <button className="w-full py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                          <IconEdit className="h-5 w-5" />
                          Edit Job
                        </button>
                      </Link>
                      <button
                        onClick={handleToggleJobStatus}
                        disabled={isTogglingStatus}
                        className={`w-full py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50 ${
                          job.isActive
                            ? "bg-yellow-50 text-yellow-700 hover:bg-yellow-100 border border-yellow-200"
                            : "bg-green-50 text-green-700 hover:bg-green-100 border border-green-200"
                        }`}
                      >
                        {isTogglingStatus ? (
                          <IconLoader2 className="h-5 w-5 animate-spin" />
                        ) : job.isActive ? (
                          <IconEyeOff className="h-5 w-5" />
                        ) : (
                          <IconEye className="h-5 w-5" />
                        )}
                        {job.isActive ? "Deactivate Job" : "Activate Job"}
                      </button>
                      <button
                        onClick={handleDeleteJob}
                        disabled={isDeleting}
                        className="w-full py-3 rounded-xl bg-red-50 text-red-600 font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2 border border-red-200 disabled:opacity-50"
                      >
                        {isDeleting ? <IconLoader2 className="h-5 w-5 animate-spin" /> : <IconTrash className="h-5 w-5" />}
                        Delete Job
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
                    <h3 className="text-sm text-gray-500 mb-3">Job Stats</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Status</span>
                        <span className={`font-medium ${job.isActive ? "text-green-600" : "text-gray-400"}`}>
                          {job.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Applications</span>
                        <span className="text-gray-900 font-medium">{job.applicationCount || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Posted</span>
                        <span className="text-gray-900 font-medium">{new Date(job.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6 sticky top-24">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Apply Now</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-gray-500 mb-2">Cover Letter <span className="text-red-500">*</span></label>
                        <textarea
                          value={coverLetter}
                          onChange={(e) => setCoverLetter(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20 transition-colors resize-none h-40"
                          placeholder="Tell us why you're a great fit..."
                        />
                      </div>
                      <button
                        onClick={handleApply}
                        disabled={isApplying || !coverLetter.trim()}
                        className="w-full py-3 rounded-xl bg-[#800020] text-white font-medium hover:bg-[#9a1a3a] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isApplying ? <IconLoader2 className="h-5 w-5 animate-spin" /> : <IconSend className="h-5 w-5" />}
                        {isApplying ? "Submitting..." : "Submit Application"}
                      </button>
                      <p className="text-xs text-gray-400 text-center">A cover letter is required. By applying, you agree to share your profile with {job.companyName}</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
                    <h3 className="text-sm text-gray-500 mb-3">Quick Stats</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Applications</span>
                        <span className="text-gray-900 font-medium">{job.applicationCount || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Posted</span>
                        <span className="text-gray-900 font-medium">{new Date(job.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {!isJobOwner && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAIOpen(true)}
          className="fixed bottom-6 right-6 z-50 h-14 w-14 bg-[#800020] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#9a1a3a] transition-colors"
        >
          <IconSparkles className="h-6 w-6" />
        </motion.button>
      )}

      <AnimatePresence>
        {isAIOpen && !isJobOwner && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAIOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white border-l border-gray-200 z-50 flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-[#800020] rounded-xl flex items-center justify-center">
                    <IconSparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-900">AI Career Assistant</h2>
                    <p className="text-xs text-gray-500">Powered by Gemini</p>
                  </div>
                </div>
                <button onClick={() => setIsAIOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <IconX className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-3 mb-6">
                  {aiActions.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => handleAIAction(action.id)}
                      disabled={aiLoading}
                      className={`w-full p-4 rounded-xl border transition-all text-left flex items-start gap-4 ${
                        activeAction === action.id ? "border-[#800020] bg-red-50" : "border-gray-200 hover:border-gray-300 bg-white"
                      } disabled:opacity-50`}
                    >
                      <action.icon className={`h-5 w-5 mt-0.5 ${activeAction === action.id ? "text-[#800020]" : "text-gray-400"}`} />
                      <div>
                        <div className="font-medium text-sm text-gray-900">{action.label}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{action.description}</div>
                      </div>
                    </button>
                  ))}
                </div>

                {aiLoading && (
                  <div className="flex flex-col items-center justify-center py-12">
                    <IconLoader2 className="h-8 w-8 text-[#800020] animate-spin mb-3" />
                    <p className="text-sm text-gray-500">Analyzing...</p>
                  </div>
                )}

                {aiResponse && !aiLoading && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl p-5 bg-gray-50 border border-gray-200">
                    <div className="prose prose-sm max-w-none prose-p:text-gray-600 prose-strong:text-gray-900 prose-li:text-gray-600 prose-headings:text-gray-900">
                      <ReactMarkdown>{aiResponse}</ReactMarkdown>
                    </div>
                  </motion.div>
                )}

                {!aiResponse && !aiLoading && (
                  <div className="text-center py-12 text-gray-400">
                    <IconSparkles className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Select an action to get AI-powered insights</p>
                  </div>
                )}
              </div>

              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <p className="text-xs text-gray-500 text-center">AI analyzes your profile (DSA progress, GitHub) for personalized insights</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
