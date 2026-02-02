"use client";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import {
  IconSparkles,
  IconLoader2,
  IconRefresh,
  IconArrowRight,
  IconTarget,
} from "@tabler/icons-react";
import ReactMarkdown from "react-markdown";

interface Problem {
  id: string;
  title: string;
  difficulty: string;
  tags: string[];
  solved?: boolean;
}

interface AIInsightsProps {
  solvedProblems: Problem[];
  totalProblems: Problem[];
}

export function AIInsights({ solvedProblems, totalProblems }: AIInsightsProps) {
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [dailyChallenge, setDailyChallenge] = useState<{
    suggestion: string;
    problemId: string | null;
    problem: Problem | null;
  } | null>(null);
  const [loadingRec, setLoadingRec] = useState(false);
  const [loadingDaily, setLoadingDaily] = useState(false);

  const fetchRecommendations = async () => {
    setLoadingRec(true);
    try {
      const res = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ solvedProblems, totalProblems }),
      });
      const data = await res.json();
      setRecommendations(data.recommendations);
    } catch (error) {
      setRecommendations("Unable to fetch recommendations at this time.");
    } finally {
      setLoadingRec(false);
    }
  };

  const fetchDailyChallenge = async () => {
    setLoadingDaily(true);
    try {
      const res = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ solvedProblems, totalProblems, type: "daily" }),
      });
      const data = await res.json();
      setDailyChallenge(data);
    } catch (error) {
      setDailyChallenge({ suggestion: "Unable to fetch challenge", problemId: null, problem: null });
    } finally {
      setLoadingDaily(false);
    }
  };

  useEffect(() => {
    if (totalProblems.length > 0) {
      fetchDailyChallenge();
    }
  }, [totalProblems.length]);

  return (
    <div className="space-y-4">
      {/* Daily Challenge Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 text-white"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <IconTarget className="h-5 w-5 text-amber-400" />
            <h3 className="font-semibold">Daily Challenge</h3>
          </div>
          <button
            onClick={fetchDailyChallenge}
            disabled={loadingDaily}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50"
          >
            <IconRefresh className={`h-4 w-4 ${loadingDaily ? "animate-spin" : ""}`} />
          </button>
        </div>

        {loadingDaily ? (
          <div className="flex items-center justify-center py-4">
            <IconLoader2 className="h-6 w-6 animate-spin text-neutral-400" />
          </div>
        ) : dailyChallenge ? (
          <div>
            <p className="text-neutral-300 text-sm mb-3">{dailyChallenge.suggestion}</p>
            {dailyChallenge.problem && (
              <Link href={`/problems/${dailyChallenge.problemId}`}>
                <button className="w-full flex items-center justify-between px-4 py-2.5 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
                  <div className="text-left">
                    <div className="font-medium text-sm">{dailyChallenge.problem.title}</div>
                    <div className="text-xs text-neutral-400">{dailyChallenge.problem.difficulty}</div>
                  </div>
                  <IconArrowRight className="h-4 w-4" />
                </button>
              </Link>
            )}
          </div>
        ) : (
          <p className="text-neutral-400 text-sm">No challenge available</p>
        )}
      </motion.div>

      {/* AI Recommendations Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <IconSparkles className="h-5 w-5 text-white" />
            <h3 className="font-semibold text-white">AI Insights</h3>
          </div>
          <button
            onClick={fetchRecommendations}
            disabled={loadingRec}
            className="px-3 py-1.5 text-xs font-medium bg-white text-black rounded-lg hover:bg-neutral-200 transition-colors disabled:opacity-50 flex items-center gap-1.5"
          >
            {loadingRec ? (
              <>
                <IconLoader2 className="h-3 w-3 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <IconSparkles className="h-3 w-3" />
                Get Insights
              </>
            )}
          </button>
        </div>

        <div className="p-6">
          {loadingRec ? (
            <div className="flex items-center justify-center py-8">
              <IconLoader2 className="h-8 w-8 animate-spin text-neutral-500" />
            </div>
          ) : recommendations ? (
            <div className="prose prose-sm max-w-none prose-invert">
              <ReactMarkdown>{recommendations}</ReactMarkdown>
            </div>
          ) : (
            <div className="text-center py-8">
              <IconSparkles className="h-10 w-10 mx-auto mb-3 text-neutral-600" />
              <p className="text-neutral-500 text-sm">
                Click &quot;Get Insights&quot; for personalized recommendations
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
