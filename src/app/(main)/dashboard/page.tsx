"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  IconCode,
  IconTrophy,
  IconBriefcase,
  IconArrowRight,
  IconCheckbox,
  IconFlame,
  IconTarget,
} from "@tabler/icons-react";
import { AIInsights } from "@/components/dashboard/AIInsights";

interface Problem {
  id: string;
  title: string;
  difficulty: string;
  tags: string[];
  solved?: boolean;
}

export default function DashboardPage() {
  const [stats, setStats] = useState({
    problemsSolved: 0,
    totalProblems: 0,
    easySolved: 0,
    mediumSolved: 0,
    hardSolved: 0,
    easyTotal: 0,
    mediumTotal: 0,
    hardTotal: 0,
  });
  const [allProblems, setAllProblems] = useState<Problem[]>([]);
  const [solvedProblems, setSolvedProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const problemsRes = await fetch("/api/problems");
      const problems = await problemsRes.json();

      const solved = problems.filter((p: any) => p.solved);

      setAllProblems(problems);
      setSolvedProblems(solved);
      setStats({
        problemsSolved: solved.length,
        totalProblems: problems.length,
        easySolved: solved.filter((p: any) => p.difficulty === "EASY").length,
        mediumSolved: solved.filter((p: any) => p.difficulty === "MEDIUM").length,
        hardSolved: solved.filter((p: any) => p.difficulty === "HARD").length,
        easyTotal: problems.filter((p: any) => p.difficulty === "EASY").length,
        mediumTotal: problems.filter((p: any) => p.difficulty === "MEDIUM").length,
        hardTotal: problems.filter((p: any) => p.difficulty === "HARD").length,
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const progressPercentage =
    stats.totalProblems > 0
      ? Math.round((stats.problemsSolved / stats.totalProblems) * 100)
      : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-white/20 border-t-white animate-spin" />
      </div>
    );
  }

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

      <div className="relative container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-neutral-400">Track your progress and keep improving</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 bg-white rounded-lg flex items-center justify-center">
                <IconCode className="h-5 w-5 text-black" />
              </div>
              <IconTrophy className="h-5 w-5 text-neutral-600" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {stats.problemsSolved}
            </div>
            <div className="text-neutral-400 text-sm">Problems Solved</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                <IconCheckbox className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {stats.easySolved}<span className="text-lg text-neutral-500">/{stats.easyTotal}</span>
            </div>
            <div className="text-neutral-400 text-sm">Easy</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 bg-amber-500 rounded-lg flex items-center justify-center">
                <IconFlame className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {stats.mediumSolved}<span className="text-lg text-neutral-500">/{stats.mediumTotal}</span>
            </div>
            <div className="text-neutral-400 text-sm">Medium</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 bg-red-500 rounded-lg flex items-center justify-center">
                <IconTarget className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {stats.hardSolved}<span className="text-lg text-neutral-500">/{stats.hardTotal}</span>
            </div>
            <div className="text-neutral-400 text-sm">Hard</div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Progress Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2"
          >
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10">
                <h2 className="text-lg font-semibold text-white">Overall Progress</h2>
              </div>
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium text-neutral-400">
                      {stats.problemsSolved} / {stats.totalProblems} Problems
                    </span>
                    <span className="text-sm font-bold text-white">
                      {progressPercentage}%
                    </span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercentage}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-white rounded-full"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm font-medium text-neutral-300">Easy</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">
                        {stats.easySolved}/{stats.easyTotal}
                      </span>
                      <div className="w-20 bg-white/10 rounded-full h-1.5">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: stats.easyTotal > 0 ? `${(stats.easySolved / stats.easyTotal) * 100}%` : '0%' }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                      <span className="text-sm font-medium text-neutral-300">Medium</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">
                        {stats.mediumSolved}/{stats.mediumTotal}
                      </span>
                      <div className="w-20 bg-white/10 rounded-full h-1.5">
                        <div
                          className="h-full bg-amber-500 rounded-full"
                          style={{ width: stats.mediumTotal > 0 ? `${(stats.mediumSolved / stats.mediumTotal) * 100}%` : '0%' }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-sm font-medium text-neutral-300">Hard</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">
                        {stats.hardSolved}/{stats.hardTotal}
                      </span>
                      <div className="w-20 bg-white/10 rounded-full h-1.5">
                        <div
                          className="h-full bg-red-500 rounded-full"
                          style={{ width: stats.hardTotal > 0 ? `${(stats.hardSolved / stats.hardTotal) * 100}%` : '0%' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10">
                <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
              </div>
              <div className="p-6 space-y-3">
                <Link href="/problems">
                  <button className="relative group w-full flex items-center justify-between px-4 py-3 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <IconCode className="h-5 w-5" />
                      <span>Solve Problems</span>
                    </div>
                    <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/jobs">
                  <button className="relative group w-full flex items-center justify-between px-4 py-3 bg-white/5 text-white rounded-lg font-medium border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <IconBriefcase className="h-5 w-5" />
                      <span>Browse Jobs</span>
                    </div>
                    <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* AI Insights Section */}
        <div className="mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <h2 className="text-xl font-bold text-white">AI-Powered Insights</h2>
            <p className="text-neutral-500 text-sm">Get personalized recommendations to improve faster</p>
          </motion.div>

          <AIInsights solvedProblems={solvedProblems} totalProblems={allProblems} />
        </div>
      </div>
    </div>
  );
}
