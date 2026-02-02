"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  IconSparkles,
  IconX,
  IconSend,
  IconBriefcase,
  IconFileText,
  IconMessageCircle,
  IconTarget,
  IconTrendingUp,
  IconLoader2,
  IconChevronRight,
  IconBrain,
  IconRocket,
  IconCurrencyRupee,
} from "@tabler/icons-react";

interface Job {
  id: string;
  title: string;
  companyName: string;
  skills: string[];
  salary?: string | null;
  location: string;
  experienceLevel: string;
}

interface AIJobAssistantProps {
  jobs: Job[];
  userSkills?: string[];
}

type AssistantMode = "match" | "resume" | "cover" | "interview" | "salary" | "chat";

export function AIJobAssistant({ jobs, userSkills = [] }: AIJobAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AssistantMode>("match");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>("");
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "ai"; content: string }>>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const analyzeJobMatch = async () => {
    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/ai/job-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobs, userSkills }),
      });

      const data = await response.json();
      setResult(data.analysis || "Unable to analyze at this time.");
    } catch (error) {
      setResult("Error analyzing jobs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const generateCoverLetter = async () => {
    if (!selectedJob) {
      setResult("Please select a job first to generate a cover letter.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/ai/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job: selectedJob, userSkills }),
      });

      const data = await response.json();
      setResult(data.coverLetter || "Unable to generate cover letter at this time.");
    } catch (error) {
      setResult("Error generating cover letter. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const generateInterviewQuestions = async () => {
    if (!selectedJob) {
      setResult("Please select a job first to get interview questions.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/ai/interview-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job: selectedJob }),
      });

      const data = await response.json();
      setResult(data.questions || "Unable to generate interview questions at this time.");
    } catch (error) {
      setResult("Error generating interview questions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const analyzeSalary = async () => {
    if (!selectedJob) {
      setResult("Please select a job first to analyze salary.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/ai/salary-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job: selectedJob }),
      });

      const data = await response.json();
      setResult(data.insights || "Unable to analyze salary at this time.");
    } catch (error) {
      setResult("Error analyzing salary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage = chatInput;
    setChatInput("");
    setChatHistory((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch("/api/ai/job-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          context: { jobs: jobs.slice(0, 5), selectedJob },
        }),
      });

      const data = await response.json();
      setChatHistory((prev) => [...prev, { role: "ai", content: data.response || "I couldn't understand that. Please try again." }]);
    } catch (error) {
      setChatHistory((prev) => [...prev, { role: "ai", content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const modes = [
    { id: "match", label: "Job Match", icon: IconTarget, color: "bg-emerald-500" },
    { id: "cover", label: "Cover Letter", icon: IconFileText, color: "bg-blue-500" },
    { id: "interview", label: "Interview Prep", icon: IconMessageCircle, color: "bg-purple-500" },
    { id: "salary", label: "Salary Insights", icon: IconCurrencyRupee, color: "bg-amber-500" },
    { id: "chat", label: "AI Chat", icon: IconBrain, color: "bg-black" },
  ];

  const handleModeAction = () => {
    switch (mode) {
      case "match":
        analyzeJobMatch();
        break;
      case "cover":
        generateCoverLetter();
        break;
      case "interview":
        generateInterviewQuestions();
        break;
      case "salary":
        analyzeSalary();
        break;
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 bg-black text-white rounded-full shadow-lg flex items-center justify-center hover:bg-neutral-800 transition-colors z-50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <IconSparkles className="h-6 w-6" />
      </motion.button>

      {/* Slide-out Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-black rounded-lg flex items-center justify-center">
                    <IconSparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-neutral-900">AI Career Assistant</h2>
                    <p className="text-xs text-neutral-500">Powered by AI</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                >
                  <IconX className="h-5 w-5 text-neutral-500" />
                </button>
              </div>

              {/* Mode Selector */}
              <div className="p-4 border-b border-neutral-100">
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {modes.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        setMode(m.id as AssistantMode);
                        setResult("");
                      }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                        mode === m.id
                          ? `${m.color} text-white`
                          : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                      }`}
                    >
                      <m.icon className="h-4 w-4" />
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto p-4">
                {mode !== "chat" ? (
                  <>
                    {/* Job Selector */}
                    {(mode === "cover" || mode === "interview" || mode === "salary") && (
                      <div className="mb-4">
                        <label className="text-sm font-medium text-neutral-700 mb-2 block">
                          Select a Job
                        </label>
                        <select
                          value={selectedJob?.id || ""}
                          onChange={(e) => {
                            const job = jobs.find((j) => j.id === e.target.value);
                            setSelectedJob(job || null);
                          }}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm"
                        >
                          <option value="">Choose a job...</option>
                          {jobs.map((job) => (
                            <option key={job.id} value={job.id}>
                              {job.title} at {job.companyName}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {/* Mode Description */}
                    <div className="mb-4 p-4 bg-neutral-50 rounded-lg">
                      {mode === "match" && (
                        <div>
                          <h3 className="font-medium text-neutral-900 mb-1">AI Job Matching</h3>
                          <p className="text-sm text-neutral-600">
                            Get personalized job recommendations based on your skills and experience. Our AI analyzes job requirements and matches them with your profile.
                          </p>
                        </div>
                      )}
                      {mode === "cover" && (
                        <div>
                          <h3 className="font-medium text-neutral-900 mb-1">Cover Letter Generator</h3>
                          <p className="text-sm text-neutral-600">
                            Generate a professional cover letter tailored to the specific job. Just select a job and let AI craft the perfect introduction.
                          </p>
                        </div>
                      )}
                      {mode === "interview" && (
                        <div>
                          <h3 className="font-medium text-neutral-900 mb-1">Interview Preparation</h3>
                          <p className="text-sm text-neutral-600">
                            Get likely interview questions based on the job description. Includes technical and behavioral questions specific to the role.
                          </p>
                        </div>
                      )}
                      {mode === "salary" && (
                        <div>
                          <h3 className="font-medium text-neutral-900 mb-1">Salary Insights</h3>
                          <p className="text-sm text-neutral-600">
                            Get detailed salary analysis for the position including market rates, negotiation tips, and factors affecting compensation in India.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={handleModeAction}
                      disabled={loading}
                      className="w-full py-3 bg-black text-white rounded-lg font-medium hover:bg-neutral-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <IconLoader2 className="h-5 w-5 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <IconRocket className="h-5 w-5" />
                          {mode === "match" && "Analyze Job Matches"}
                          {mode === "cover" && "Generate Cover Letter"}
                          {mode === "interview" && "Get Interview Questions"}
                          {mode === "salary" && "Analyze Salary"}
                        </>
                      )}
                    </button>

                    {/* Results */}
                    {result && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 p-4 bg-white border border-neutral-200 rounded-lg"
                      >
                        <div className="prose prose-sm max-w-none">
                          <pre className="whitespace-pre-wrap text-sm text-neutral-700 font-sans">
                            {result}
                          </pre>
                        </div>
                      </motion.div>
                    )}
                  </>
                ) : (
                  /* Chat Mode */
                  <div className="flex flex-col h-full">
                    {/* Chat History */}
                    <div className="flex-1 space-y-4 mb-4">
                      {chatHistory.length === 0 && (
                        <div className="text-center py-8">
                          <IconBrain className="h-12 w-12 text-neutral-300 mx-auto mb-3" />
                          <p className="text-neutral-500 text-sm">
                            Ask me anything about jobs, careers, or the job market in India!
                          </p>
                          <div className="mt-4 space-y-2">
                            {[
                              "What skills should I learn for a frontend role?",
                              "How to negotiate salary in India?",
                              "Best companies for freshers in Bangalore?",
                            ].map((suggestion) => (
                              <button
                                key={suggestion}
                                onClick={() => {
                                  setChatInput(suggestion);
                                }}
                                className="block w-full text-left px-3 py-2 text-sm bg-neutral-50 hover:bg-neutral-100 rounded-lg text-neutral-600 transition-colors"
                              >
                                <IconChevronRight className="inline h-4 w-4 mr-1" />
                                {suggestion}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      {chatHistory.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[80%] px-4 py-2 rounded-lg ${
                              msg.role === "user"
                                ? "bg-black text-white"
                                : "bg-neutral-100 text-neutral-900"
                            }`}
                          >
                            <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                          </div>
                        </div>
                      ))}
                      {loading && (
                        <div className="flex justify-start">
                          <div className="bg-neutral-100 px-4 py-2 rounded-lg">
                            <IconLoader2 className="h-5 w-5 animate-spin text-neutral-500" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input (only for chat mode) */}
              {mode === "chat" && (
                <div className="p-4 border-t border-neutral-200">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && sendChatMessage()}
                      placeholder="Ask about jobs, salaries, interviews..."
                      className="flex-1 px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm"
                    />
                    <button
                      onClick={sendChatMessage}
                      disabled={loading || !chatInput.trim()}
                      className="px-4 py-2 bg-black text-white rounded-lg hover:bg-neutral-800 transition-colors disabled:opacity-50"
                    >
                      <IconSend className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
