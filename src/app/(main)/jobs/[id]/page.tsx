"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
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
} from "@tabler/icons-react";
import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";
import Image from "next/image";

type AIAction = "match" | "tips" | "skills" | "interview" | "cover-letter";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<any>(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [isApplying, setIsApplying] = useState(false);
  const [loading, setLoading] = useState(true);

  // AI Assistant State
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [aiLoading, setAILoading] = useState(false);
  const [activeAction, setActiveAction] = useState<AIAction | null>(null);
  const [aiResponse, setAIResponse] = useState<string | null>(null);

  useEffect(() => {
    fetchJob();
  }, [params.id]);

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

  const handleApply = async () => {
    setIsApplying(true);
    try {
      const res = await fetch("/api/jobs/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: job.id,
          coverLetter,
        }),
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
    {
      id: "match" as AIAction,
      label: "Job Match",
      icon: IconTarget,
      description: "See how well you match",
    },
    {
      id: "tips" as AIAction,
      label: "Application Tips",
      icon: IconBulb,
      description: "Get personalized advice",
    },
    {
      id: "skills" as AIAction,
      label: "Skills Gap",
      icon: IconCode,
      description: "Identify what to learn",
    },
    {
      id: "interview" as AIAction,
      label: "Interview Prep",
      icon: IconMessageQuestion,
      description: "Practice questions",
    },
    {
      id: "cover-letter" as AIAction,
      label: "Generate Cover Letter",
      icon: IconFileText,
      description: "AI-written cover letter",
    },
  ];

  const handleAIAction = async (action: AIAction) => {
    setAILoading(true);
    setActiveAction(action);
    setAIResponse(null);

    try {
      const res = await fetch("/api/ai/job-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          job,
          additionalContext: action === "cover-letter" ? coverLetter : undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setAIResponse(data.error || "Something went wrong");
        return;
      }

      const response =
        data.analysis || data.tips || data.questions || data.coverLetter;
      setAIResponse(response);

      // Auto-fill cover letter if generated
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
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-2 border-white/20 border-t-white animate-spin" />
          <div className="absolute inset-0 h-16 w-16 rounded-full bg-gradient-to-tr from-white/10 to-transparent blur-sm" />
        </div>
      </div>
    );
  }

  if (!job) return null;

  const workModeIcon = {
    ONSITE: IconBuilding,
    REMOTE: IconHome,
    HYBRID: IconUsers,
  }[job.workMode] || IconBuilding;

  const WorkModeIcon = workModeIcon;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-5xl">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.push("/jobs")}
          className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors mb-8 group"
        >
          <IconChevronRight className="h-4 w-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
          Back to Jobs
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header Card */}
          <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 mb-6 overflow-hidden">
            {/* Gradient Accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

            <div className="flex items-start gap-6">
              {/* Company Logo */}
              {job.companyLogo ? (
                <div className="relative h-20 w-20 rounded-2xl bg-white/10 border border-white/10 overflow-hidden flex-shrink-0">
                  <Image
                    src={job.companyLogo}
                    alt={job.companyName}
                    fill
                    className="object-contain p-2"
                  />
                </div>
              ) : (
                <div className="h-20 w-20 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <IconBuilding className="h-10 w-10 text-white/40" />
                </div>
              )}

              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                      {job.title}
                    </h1>
                    <p className="text-xl text-neutral-300">{job.companyName}</p>
                  </div>

                  {job.urgentHiring && (
                    <span className="px-3 py-1 rounded-full bg-white text-black text-sm font-medium flex items-center gap-1">
                      <IconTrendingUp className="h-4 w-4" />
                      Urgent Hiring
                    </span>
                  )}
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 mt-4 text-neutral-400">
                  <span className="flex items-center gap-2">
                    <IconMapPin className="h-4 w-4" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <WorkModeIcon className="h-4 w-4" />
                    {job.workMode}
                  </span>
                  <span className="flex items-center gap-2">
                    <IconBriefcase className="h-4 w-4" />
                    {job.type.replace("_", " ")}
                  </span>
                  {job.salary && (
                    <span className="flex items-center gap-2">
                      <IconCoin className="h-4 w-4" />
                      {job.salary}
                    </span>
                  )}
                  <span className="flex items-center gap-2">
                    <IconClock className="h-4 w-4" />
                    {job.minExperience}-{job.maxExperience || job.minExperience + 2} years
                  </span>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="px-3 py-1 rounded-full border border-white/20 text-sm text-neutral-300">
                    {job.experienceLevel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Job Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-white" />
                  About the Role
                </h2>
                <div className="prose prose-invert prose-neutral max-w-none prose-p:text-neutral-300 prose-strong:text-white prose-li:text-neutral-300">
                  <ReactMarkdown>{job.description}</ReactMarkdown>
                </div>
              </div>

              {/* Skills */}
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-white" />
                  Required Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill: string) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full border border-white/20 bg-white/5 text-sm text-neutral-200 hover:bg-white/10 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-white" />
                  Requirements
                </h2>
                <ul className="space-y-3">
                  {job.requirements.map((req: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-neutral-300">
                      <IconCheck className="h-5 w-5 text-white/60 flex-shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              {job.benefits && job.benefits.length > 0 && (
                <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                  <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-white" />
                    Benefits
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {job.benefits.map((benefit: string, i: number) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-neutral-300"
                      >
                        <div className="h-2 w-2 rounded-full bg-white/40" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Application */}
            <div className="space-y-6">
              {/* Apply Card */}
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sticky top-6">
                <h2 className="text-lg font-semibold text-white mb-4">
                  Apply Now
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-neutral-400 mb-2">
                      Cover Letter
                    </label>
                    <textarea
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-colors resize-none h-40"
                      placeholder="Tell us why you're a great fit..."
                    />
                  </div>

                  <button
                    onClick={handleApply}
                    disabled={isApplying}
                    className="w-full py-3 rounded-xl bg-white text-black font-medium hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isApplying ? (
                      <IconLoader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <IconSend className="h-5 w-5" />
                    )}
                    {isApplying ? "Submitting..." : "Submit Application"}
                  </button>

                  <p className="text-xs text-neutral-500 text-center">
                    By applying, you agree to share your profile with {job.companyName}
                  </p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                <h3 className="text-sm text-neutral-400 mb-3">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Applications</span>
                    <span className="text-white font-medium">
                      {job.applicationCount || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Posted</span>
                    <span className="text-white font-medium">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Assistant Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsAIOpen(true)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 bg-white text-black rounded-full shadow-lg shadow-white/20 flex items-center justify-center hover:bg-neutral-200 transition-colors"
      >
        <IconSparkles className="h-6 w-6" />
      </motion.button>

      {/* AI Assistant Panel */}
      <AnimatePresence>
        {isAIOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAIOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-neutral-950 border-l border-white/10 z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center">
                    <IconSparkles className="h-5 w-5 text-black" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-white">AI Career Assistant</h2>
                    <p className="text-xs text-neutral-500">Powered by Gemini</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAIOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <IconX className="h-5 w-5 text-neutral-400" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {/* Actions Grid */}
                <div className="space-y-3 mb-6">
                  {aiActions.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => handleAIAction(action.id)}
                      disabled={aiLoading}
                      className={`w-full p-4 rounded-xl border transition-all text-left flex items-start gap-4 ${
                        activeAction === action.id
                          ? "border-white bg-white/10"
                          : "border-white/10 hover:border-white/30 bg-white/5"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      <action.icon
                        className={`h-5 w-5 mt-0.5 ${
                          activeAction === action.id
                            ? "text-white"
                            : "text-neutral-500"
                        }`}
                      />
                      <div>
                        <div className="font-medium text-sm text-white">
                          {action.label}
                        </div>
                        <div className="text-xs text-neutral-500 mt-0.5">
                          {action.description}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Response */}
                {aiLoading && (
                  <div className="flex flex-col items-center justify-center py-12">
                    <IconLoader2 className="h-8 w-8 text-white animate-spin mb-3" />
                    <p className="text-sm text-neutral-500">Analyzing...</p>
                  </div>
                )}

                {aiResponse && !aiLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl p-5 bg-white/5 border border-white/10"
                  >
                    <div className="prose prose-sm prose-invert max-w-none prose-p:text-neutral-300 prose-strong:text-white prose-li:text-neutral-300 prose-headings:text-white">
                      <ReactMarkdown>{aiResponse}</ReactMarkdown>
                    </div>
                  </motion.div>
                )}

                {!aiResponse && !aiLoading && (
                  <div className="text-center py-12 text-neutral-500">
                    <IconSparkles className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">
                      Select an action to get AI-powered insights
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-white/10 bg-neutral-900/50">
                <p className="text-xs text-neutral-500 text-center">
                  AI analyzes your profile (DSA progress, GitHub) for personalized insights
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
