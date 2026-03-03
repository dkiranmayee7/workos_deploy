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
  IconBrain,
  IconSparkles,
  IconClock,
  IconCalendar,
  IconTrendingUp,
  IconBookmark,
  IconRocket,
  IconStar,
  IconChartBar,
  IconUsers,
  IconUser,
  IconBolt,
  IconBrandGithub,
  IconGitFork,
  IconPlus,
  IconEye,
  IconBuilding,
  IconMapPin,
  IconCurrencyRupee,
} from "@tabler/icons-react";
import { AIInsights } from "@/components/dashboard/AIInsights";

interface Problem {
  id: string;
  title: string;
  slug: string;
  difficulty: string;
  tags: string[];
  solved?: boolean;
  acceptanceRate?: number;
}

interface Submission {
  id: string;
  problemId: string;
  status: string;
  submittedAt: string;
  problem?: {
    title: string;
    difficulty: string;
  };
}

interface UserData {
  username?: string;
  role?: string;
  companyName?: string | null;
  companyLogo?: string | null;
  skillLevel?: string | null;
  assessmentScore?: number | null;
  githubUsername?: string | null;
  createdAt?: string;
}

interface GitHubRepo {
  id: string;
  repoName: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  url: string;
}

interface Job {
  id: string;
  title: string;
  companyName: string;
  location: string;
  type: string;
  applicationCount: number;
  isActive: boolean;
  createdAt: string;
}

interface StudentApplication {
  id: string;
  status: string;
  appliedAt: string;
  interviewDate: string | null;
  interviewNotes: string | null;
  job: {
    id: string;
    title: string;
    companyName: string;
    location: string;
    type: string;
    company?: {
      companyLogo: string | null;
    };
  };
}

interface JobApplication {
  id: string;
  status: string;
  appliedAt: string;
  user: {
    username: string;
    email: string;
    skillLevel?: string | null;
  };
  job: {
    title: string;
  };
}

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUserData(data);
      }
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gray-200 border-t-[#800020] animate-spin" />
      </div>
    );
  }

  // Show company dashboard for company users
  if (userData?.role === "COMPANY") {
    return <CompanyDashboard userData={userData} />;
  }

  // Show student dashboard for students
  return <StudentDashboard userData={userData} />;
}

// Student Dashboard Component
function StudentDashboard({ userData }: { userData: UserData | null }) {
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
  const [recommendedProblems, setRecommendedProblems] = useState<Problem[]>([]);
  const [recentSubmissions, setRecentSubmissions] = useState<Submission[]>([]);
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([]);
  const [jobsCount, setJobsCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [applications, setApplications] = useState<StudentApplication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
    fetchRecentSubmissions();
    fetchGitHubRepos();
    fetchApplications();
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [userData]);

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs?limit=5");
      if (res.ok) {
        const data = await res.json();
        setJobsCount(Array.isArray(data) ? data.length : 0);
      }
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    }
  };

  const fetchGitHubRepos = async () => {
    try {
      const res = await fetch("/api/github/repos");
      if (res.ok) {
        const data = await res.json();
        setGithubRepos(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Failed to fetch GitHub repos:", error);
    }
  };

  const fetchApplications = async () => {
    try {
      const res = await fetch("/api/applications/student");
      if (res.ok) {
        const data = await res.json();
        setApplications(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Failed to fetch applications:", error);
    }
  };

  const fetchRecentSubmissions = async () => {
    try {
      const res = await fetch("/api/problems/submissions/recent");
      if (res.ok) {
        const data = await res.json();
        setRecentSubmissions(Array.isArray(data) ? data.slice(0, 5) : []);
        calculateStreak(data);
      }
    } catch (error) {
      console.error("Failed to fetch submissions:", error);
    }
  };

  const calculateStreak = (submissions: Submission[]) => {
    if (!submissions || submissions.length === 0) {
      setStreak(0);
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dates = new Set(
      submissions.map((s) => {
        const d = new Date(s.submittedAt);
        d.setHours(0, 0, 0, 0);
        return d.getTime();
      })
    );

    let currentStreak = 0;
    let checkDate = new Date(today);

    while (dates.has(checkDate.getTime())) {
      currentStreak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    setStreak(currentStreak);
  };

  const fetchDashboardData = async () => {
    try {
      const problemsRes = await fetch("/api/problems");
      const problemsData = await problemsRes.json();
      const problems = Array.isArray(problemsData) ? problemsData : [];

      const solved = problems.filter((p: Problem) => p.solved);
      const unsolved = problems.filter((p: Problem) => !p.solved);

      setAllProblems(problems);
      setSolvedProblems(solved);

      const recommended = getRecommendedProblems(unsolved, userData?.skillLevel);
      setRecommendedProblems(recommended);

      setStats({
        problemsSolved: solved.length,
        totalProblems: problems.length,
        easySolved: solved.filter((p: Problem) => p.difficulty === "EASY").length,
        mediumSolved: solved.filter((p: Problem) => p.difficulty === "MEDIUM").length,
        hardSolved: solved.filter((p: Problem) => p.difficulty === "HARD").length,
        easyTotal: problems.filter((p: Problem) => p.difficulty === "EASY").length,
        mediumTotal: problems.filter((p: Problem) => p.difficulty === "MEDIUM").length,
        hardTotal: problems.filter((p: Problem) => p.difficulty === "HARD").length,
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getRecommendedProblems = (unsolved: Problem[], skillLevel?: string | null) => {
    let filtered = [...unsolved];

    if (skillLevel === "BEGINNER") {
      filtered = filtered.filter((p) => p.difficulty === "EASY");
    } else if (skillLevel === "INTERMEDIATE") {
      filtered = filtered.filter((p) => p.difficulty === "EASY" || p.difficulty === "MEDIUM");
    } else if (skillLevel === "ADVANCED") {
      filtered = filtered.filter((p) => p.difficulty === "MEDIUM" || p.difficulty === "HARD");
    }

    filtered.sort((a, b) => (b.acceptanceRate || 0) - (a.acceptanceRate || 0));

    return filtered.slice(0, 5);
  };

  const progressPercentage =
    stats.totalProblems > 0
      ? Math.round((stats.problemsSolved / stats.totalProblems) * 100)
      : 0;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const getSkillLevelColor = (level?: string | null) => {
    switch (level) {
      case "BEGINNER":
        return "bg-green-500";
      case "INTERMEDIATE":
        return "bg-blue-500";
      case "ADVANCED":
        return "bg-purple-500";
      case "EXPERT":
        return "bg-amber-500";
      default:
        return "bg-gray-500";
    }
  };

  const getLearningPath = () => {
    const level = userData?.skillLevel;
    if (!level || level === "BEGINNER") {
      return {
        title: "Beginner Path",
        description: "Master the basics of programming",
        steps: [
          { name: "Basic Math Operations", done: stats.easySolved >= 3 },
          { name: "Array Fundamentals", done: stats.easySolved >= 5 },
          { name: "String Manipulation", done: stats.easySolved >= 7 },
          { name: "Control Flow", done: stats.easySolved >= 10 },
        ],
      };
    } else if (level === "INTERMEDIATE") {
      return {
        title: "Intermediate Path",
        description: "Build problem-solving skills",
        steps: [
          { name: "Two Pointers", done: stats.mediumSolved >= 2 },
          { name: "Hash Tables", done: stats.mediumSolved >= 4 },
          { name: "Binary Search", done: stats.mediumSolved >= 6 },
          { name: "Dynamic Programming Intro", done: stats.mediumSolved >= 8 },
        ],
      };
    } else {
      return {
        title: "Advanced Path",
        description: "Master complex algorithms",
        steps: [
          { name: "Graph Algorithms", done: stats.hardSolved >= 1 },
          { name: "Advanced DP", done: stats.hardSolved >= 2 },
          { name: "System Design", done: stats.hardSolved >= 3 },
          { name: "Optimization Problems", done: stats.hardSolved >= 5 },
        ],
      };
    }
  };

  const learningPath = getLearningPath();
  const pathProgress = (learningPath.steps.filter((s) => s.done).length / learningPath.steps.length) * 100;

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gray-200 border-t-[#800020] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-8 max-w-7xl">
        {/* Assessment Banner */}
        {userData && !userData.skillLevel && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Link href="/assessment">
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#800020] to-[#a02040] p-6 text-white cursor-pointer hover:shadow-lg transition-shadow">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <IconBrain className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Take the Skill Assessment</h3>
                      <p className="text-white/80 text-sm">Find out your coding level and get personalized recommendations</p>
                    </div>
                  </div>
                  <IconArrowRight className="h-6 w-6" />
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Header with Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                {getGreeting()}, {userData?.username || "Developer"}!
              </h1>
              <p className="text-gray-500">Track your progress and keep improving</p>
            </div>

            {/* Skill Level Badge */}
            {userData?.skillLevel && (
              <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-[#800020]/10 to-[#a02040]/10 rounded-full border border-[#800020]/20">
                <IconSparkles className="h-5 w-5 text-[#800020]" />
                <span className="text-sm font-medium text-gray-700">Skill Level:</span>
                <span className={`px-3 py-1 ${getSkillLevelColor(userData.skillLevel)} text-white rounded-full text-sm font-semibold`}>
                  {userData.skillLevel}
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-[#800020] rounded-lg flex items-center justify-center">
                <IconCode className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {stats.problemsSolved}<span className="text-base text-gray-400">/{stats.totalProblems}</span>
            </div>
            <div className="text-gray-500 text-sm">Problems Solved</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <IconFlame className="h-5 w-5 text-orange-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {streak}<span className="text-base text-gray-400"> days</span>
            </div>
            <div className="text-gray-500 text-sm">Current Streak</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                <IconCheckbox className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {stats.easySolved}<span className="text-base text-gray-400">/{stats.easyTotal}</span>
            </div>
            <div className="text-gray-500 text-sm">Easy</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <IconTrendingUp className="h-5 w-5 text-yellow-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {stats.mediumSolved}<span className="text-base text-gray-400">/{stats.mediumTotal}</span>
            </div>
            <div className="text-gray-500 text-sm">Medium</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-red-100 rounded-lg flex items-center justify-center">
                <IconTarget className="h-5 w-5 text-red-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {stats.hardSolved}<span className="text-base text-gray-400">/{stats.hardTotal}</span>
            </div>
            <div className="text-gray-500 text-sm">Hard</div>
          </motion.div>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Progress Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2"
          >
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden h-full">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Progress Overview</h2>
                <IconChartBar className="h-5 w-5 text-gray-400" />
              </div>
              <div className="p-6">
                {/* Overall Progress */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium text-gray-600">Overall Completion</span>
                    <span className="text-lg font-bold text-[#800020]">{progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercentage}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-[#800020] to-[#a02040] rounded-full"
                    />
                  </div>
                </div>

                {/* Difficulty Breakdown */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100">
                    <div className="text-3xl font-bold text-green-600 mb-1">{stats.easySolved}</div>
                    <div className="text-sm text-green-700 font-medium">Easy</div>
                    <div className="mt-2 w-full bg-green-200 rounded-full h-1.5">
                      <div
                        className="h-full bg-green-500 rounded-full transition-all"
                        style={{ width: stats.easyTotal > 0 ? `${(stats.easySolved / stats.easyTotal) * 100}%` : '0%' }}
                      />
                    </div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-100">
                    <div className="text-3xl font-bold text-yellow-600 mb-1">{stats.mediumSolved}</div>
                    <div className="text-sm text-yellow-700 font-medium">Medium</div>
                    <div className="mt-2 w-full bg-yellow-200 rounded-full h-1.5">
                      <div
                        className="h-full bg-yellow-500 rounded-full transition-all"
                        style={{ width: stats.mediumTotal > 0 ? `${(stats.mediumSolved / stats.mediumTotal) * 100}%` : '0%' }}
                      />
                    </div>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-xl border border-red-100">
                    <div className="text-3xl font-bold text-red-600 mb-1">{stats.hardSolved}</div>
                    <div className="text-sm text-red-700 font-medium">Hard</div>
                    <div className="mt-2 w-full bg-red-200 rounded-full h-1.5">
                      <div
                        className="h-full bg-red-500 rounded-full transition-all"
                        style={{ width: stats.hardTotal > 0 ? `${(stats.hardSolved / stats.hardTotal) * 100}%` : '0%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Learning Path */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden h-full">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Learning Path</h2>
                <IconRocket className="h-5 w-5 text-gray-400" />
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-900">{learningPath.title}</h3>
                  <p className="text-sm text-gray-500">{learningPath.description}</p>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-[#800020]">{Math.round(pathProgress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-full bg-[#800020] rounded-full transition-all"
                      style={{ width: `${pathProgress}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {learningPath.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 p-2 rounded-lg ${
                        step.done ? "bg-green-50" : "bg-gray-50"
                      }`}
                    >
                      <div
                        className={`h-6 w-6 rounded-full flex items-center justify-center ${
                          step.done ? "bg-green-500" : "bg-gray-300"
                        }`}
                      >
                        {step.done ? (
                          <IconCheckbox className="h-4 w-4 text-white" />
                        ) : (
                          <span className="text-xs text-white font-medium">{idx + 1}</span>
                        )}
                      </div>
                      <span className={`text-sm ${step.done ? "text-green-700" : "text-gray-600"}`}>
                        {step.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recommended & Quick Actions Row */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Recommended Problems */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="md:col-span-2"
          >
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Recommended for You</h2>
                  <p className="text-sm text-gray-500">Based on your skill level</p>
                </div>
                <Link href="/problems" className="text-sm text-[#800020] hover:underline font-medium">
                  View All
                </Link>
              </div>
              <div className="divide-y divide-gray-100">
                {recommendedProblems.length > 0 ? (
                  recommendedProblems.map((problem) => (
                    <Link key={problem.id} href={`/problems/${problem.id}`}>
                      <div className="px-6 py-4 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                          <div className={`h-2 w-2 rounded-full ${
                            problem.difficulty === "EASY" ? "bg-green-500" :
                            problem.difficulty === "MEDIUM" ? "bg-yellow-500" : "bg-red-500"
                          }`} />
                          <div>
                            <h3 className="font-medium text-gray-900 group-hover:text-[#800020] transition-colors">
                              {problem.title}
                            </h3>
                            <div className="flex gap-2 mt-1">
                              {problem.tags.slice(0, 3).map((tag) => (
                                <span key={tag} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs px-2 py-1 rounded font-medium ${
                            problem.difficulty === "EASY" ? "bg-green-100 text-green-700" :
                            problem.difficulty === "MEDIUM" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"
                          }`}>
                            {problem.difficulty}
                          </span>
                          <IconArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#800020] group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="px-6 py-8 text-center">
                    <IconTrophy className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">Great job! You've solved all recommended problems.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-4 space-y-3">
                <Link href="/problems">
                  <button className="group w-full flex items-center justify-between px-4 py-3 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
                    <div className="flex items-center gap-3">
                      <IconCode className="h-5 w-5" />
                      <span>Solve Problems</span>
                    </div>
                    <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/assessment">
                  <button className="group w-full flex items-center justify-between px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200 hover:bg-gray-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <IconBrain className="h-5 w-5" />
                      <span>{userData?.skillLevel ? "Retake Assessment" : "Take Assessment"}</span>
                    </div>
                    <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/github">
                  <button className="group w-full flex items-center justify-between px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200 hover:bg-gray-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <IconBrandGithub className="h-5 w-5" />
                      <span>{userData?.githubUsername ? "View GitHub" : "Connect GitHub"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {githubRepos.length > 0 && (
                        <span className="text-xs bg-gray-900 text-white px-2 py-0.5 rounded-full">
                          {githubRepos.length}
                        </span>
                      )}
                      <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                </Link>
                <Link href="/jobs">
                  <button className="group w-full flex items-center justify-between px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200 hover:bg-gray-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <IconBriefcase className="h-5 w-5" />
                      <span>Browse Jobs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {jobsCount > 0 && (
                        <span className="text-xs bg-[#800020] text-white px-2 py-0.5 rounded-full">
                          {jobsCount}+
                        </span>
                      )}
                      <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                </Link>
              </div>

              {/* Activity Summary */}
              <div className="px-4 pb-4">
                <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <IconBolt className="h-5 w-5 text-[#800020]" />
                    <span className="font-medium text-gray-900">Activity Summary</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full" />
                      <span className="text-gray-600">{stats.problemsSolved} solved</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 bg-orange-500 rounded-full" />
                      <span className="text-gray-600">{streak} day streak</span>
                    </div>
                    {githubRepos.length > 0 && (
                      <>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 bg-gray-800 rounded-full" />
                          <span className="text-gray-600">{githubRepos.length} repos</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 bg-yellow-500 rounded-full" />
                          <span className="text-gray-600">{githubRepos.reduce((s, r) => s + r.stars, 0)} stars</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* GitHub Section */}
        {(userData?.githubUsername || githubRepos.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <IconBrandGithub className="h-6 w-6" />
                  GitHub Overview
                </h2>
                <p className="text-gray-500 text-sm">Your open source contributions</p>
              </div>
              <Link href="/github">
                <button className="text-sm text-[#800020] hover:underline font-medium flex items-center gap-1">
                  View All
                  <IconArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <IconCode className="h-5 w-5 text-gray-400" />
                  <span className="text-sm text-gray-500">Repositories</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{githubRepos.length}</div>
              </div>
              <div className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <IconStar className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm text-gray-500">Total Stars</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {githubRepos.reduce((sum, r) => sum + r.stars, 0)}
                </div>
              </div>
              <div className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <IconGitFork className="h-5 w-5 text-blue-500" />
                  <span className="text-sm text-gray-500">Total Forks</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {githubRepos.reduce((sum, r) => sum + r.forks, 0)}
                </div>
              </div>
              <div className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <IconChartBar className="h-5 w-5 text-purple-500" />
                  <span className="text-sm text-gray-500">Languages</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {new Set(githubRepos.map(r => r.language).filter(Boolean)).size}
                </div>
              </div>
            </div>

            {/* Top Repos */}
            {githubRepos.length > 0 && (
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">Top Repositories</h3>
                </div>
                <div className="divide-y divide-gray-100">
                  {githubRepos.slice(0, 3).map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors group"
                    >
                      <div>
                        <h4 className="font-medium text-gray-900 group-hover:text-[#800020] transition-colors">
                          {repo.repoName}
                        </h4>
                        <p className="text-sm text-gray-500 line-clamp-1">
                          {repo.description || "No description"}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        {repo.language && (
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                            {repo.language}
                          </span>
                        )}
                        <div className="flex items-center gap-1 text-gray-500">
                          <IconStar className="h-4 w-4" />
                          <span className="text-sm">{repo.stars}</span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Upcoming Interviews Section */}
        {applications.filter(app => app.interviewDate).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <IconCalendar className="h-6 w-6 text-[#800020]" />
                  Upcoming Interviews
                </h2>
                <p className="text-gray-500 text-sm">Your scheduled interviews with companies</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {applications
                .filter(app => app.interviewDate)
                .sort((a, b) => new Date(a.interviewDate!).getTime() - new Date(b.interviewDate!).getTime())
                .map((application) => {
                  const interviewDate = new Date(application.interviewDate!);
                  const isUpcoming = interviewDate > new Date();
                  const isToday = interviewDate.toDateString() === new Date().toDateString();

                  return (
                    <div
                      key={application.id}
                      className={`rounded-xl border bg-white shadow-sm overflow-hidden ${
                        isToday ? "border-[#800020] ring-2 ring-[#800020]/20" : "border-gray-200"
                      }`}
                    >
                      <div className={`px-4 py-2 ${
                        isToday ? "bg-[#800020] text-white" : isUpcoming ? "bg-blue-50 text-blue-700" : "bg-gray-100 text-gray-600"
                      }`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <IconCalendar className="h-4 w-4" />
                            <span className="text-sm font-medium">
                              {isToday ? "Today" : interviewDate.toLocaleDateString("en-US", {
                                weekday: "long",
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                          <span className="text-sm font-medium">
                            {interviewDate.toLocaleTimeString("en-US", {
                              hour: "numeric",
                              minute: "2-digit",
                              hour12: true,
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <IconBuilding className="h-5 w-5 text-gray-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 truncate">
                              {application.job.title}
                            </h3>
                            <p className="text-sm text-gray-500 truncate">
                              {application.job.companyName}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="flex items-center gap-1 text-xs text-gray-500">
                                <IconMapPin className="h-3 w-3" />
                                {application.job.location}
                              </span>
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                application.status === "PENDING" ? "bg-yellow-100 text-yellow-700" :
                                application.status === "REVIEWED" ? "bg-blue-100 text-blue-700" :
                                application.status === "ACCEPTED" ? "bg-green-100 text-green-700" :
                                "bg-gray-100 text-gray-600"
                              }`}>
                                {application.status}
                              </span>
                            </div>
                            {application.interviewNotes && (
                              <div className="mt-3 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                                <p className="text-xs font-medium text-blue-700 mb-1">Interview Details</p>
                                <p className="text-sm text-blue-900">
                                  {application.interviewNotes}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </motion.div>
        )}

        {/* My Applications Section */}
        {applications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.49 }}
            className="mb-8"
          >
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">My Applications</h2>
                  <p className="text-sm text-gray-500">Track your job application status</p>
                </div>
                <Link href="/jobs" className="text-sm text-[#800020] hover:underline font-medium">
                  Browse Jobs
                </Link>
              </div>
              <div className="divide-y divide-gray-100">
                {applications.slice(0, 5).map((application) => (
                  <Link key={application.id} href={`/jobs/${application.job.id}`}>
                    <div className="px-6 py-4 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <IconBriefcase className="h-5 w-5 text-gray-500" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 group-hover:text-[#800020] transition-colors">
                            {application.job.title}
                          </h3>
                          <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                            <span>{application.job.companyName}</span>
                            <span className="flex items-center gap-1">
                              <IconMapPin className="h-3.5 w-3.5" />
                              {application.job.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {application.interviewDate && (
                          <span className="flex items-center gap-1 text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                            <IconCalendar className="h-3 w-3" />
                            Interview Scheduled
                          </span>
                        )}
                        <span className={`text-xs px-2 py-1 rounded font-medium ${
                          application.status === "PENDING" ? "bg-yellow-100 text-yellow-700" :
                          application.status === "REVIEWED" ? "bg-blue-100 text-blue-700" :
                          application.status === "ACCEPTED" ? "bg-green-100 text-green-700" :
                          application.status === "REJECTED" ? "bg-red-100 text-red-700" :
                          "bg-gray-100 text-gray-600"
                        }`}>
                          {application.status}
                        </span>
                        <IconArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#800020] group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Connect GitHub CTA */}
        {!userData?.githubUsername && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <Link href="/github">
              <div className="rounded-xl border border-gray-200 bg-gradient-to-r from-gray-50 to-white p-6 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-gray-900 rounded-xl flex items-center justify-center">
                      <IconBrandGithub className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Connect GitHub</h3>
                      <p className="text-sm text-gray-500">Showcase your projects and get AI insights</p>
                    </div>
                  </div>
                  <IconArrowRight className="h-5 w-5 text-gray-400" />
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* AI Insights Section */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mb-6"
          >
            <h2 className="text-xl font-bold text-gray-900">AI-Powered Insights</h2>
            <p className="text-gray-500 text-sm">Get personalized recommendations to improve faster</p>
          </motion.div>

          <AIInsights solvedProblems={solvedProblems} totalProblems={allProblems} />
        </div>
      </div>
    </div>
  );
}

// Company Dashboard Component
function CompanyDashboard({ userData }: { userData: UserData | null }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanyData();
  }, []);

  const fetchCompanyData = async () => {
    try {
      const [jobsRes, applicationsRes] = await Promise.all([
        fetch("/api/jobs/company"),
        fetch("/api/applications/company?limit=10"),
      ]);

      if (jobsRes.ok) {
        const jobsData = await jobsRes.json();
        setJobs(Array.isArray(jobsData) ? jobsData : []);
      }

      if (applicationsRes.ok) {
        const applicationsData = await applicationsRes.json();
        // API returns { applications: [], pagination: {} }
        const apps = applicationsData.applications || applicationsData;
        setApplications(Array.isArray(apps) ? apps : []);
      }
    } catch (error) {
      console.error("Failed to fetch company data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const stats = {
    totalJobs: jobs.length,
    activeJobs: jobs.filter((j) => j.isActive).length,
    totalApplications: jobs.reduce((sum, j) => sum + j.applicationCount, 0),
    pendingApplications: applications.filter((a) => a.status === "PENDING").length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gray-200 border-t-[#800020] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                {getGreeting()}, {userData?.companyName || userData?.username}!
              </h1>
              <p className="text-gray-500">Manage your job postings and find top talent</p>
            </div>
            <Link href="/jobs/new">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
                <IconPlus className="h-5 w-5" />
                Post New Job
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-[#800020] rounded-lg flex items-center justify-center">
                <IconBriefcase className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.totalJobs}</div>
            <div className="text-gray-500 text-sm">Total Jobs Posted</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                <IconCheckbox className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.activeJobs}</div>
            <div className="text-gray-500 text-sm">Active Jobs</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <IconUsers className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.totalApplications}</div>
            <div className="text-gray-500 text-sm">Total Applications</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <IconClock className="h-5 w-5 text-yellow-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.pendingApplications}</div>
            <div className="text-gray-500 text-sm">Pending Review</div>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Recent Jobs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="md:col-span-2"
          >
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Your Job Postings</h2>
                  <p className="text-sm text-gray-500">Manage and track your active jobs</p>
                </div>
                <Link href="/jobs/manage" className="text-sm text-[#800020] hover:underline font-medium">
                  View All
                </Link>
              </div>
              <div className="divide-y divide-gray-100">
                {jobs.length > 0 ? (
                  jobs.slice(0, 5).map((job) => (
                    <Link key={job.id} href={`/jobs/${job.id}`}>
                      <div className="px-6 py-4 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                          <div className={`h-2 w-2 rounded-full ${job.isActive ? "bg-green-500" : "bg-gray-400"}`} />
                          <div>
                            <h3 className="font-medium text-gray-900 group-hover:text-[#800020] transition-colors">
                              {job.title}
                            </h3>
                            <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <IconMapPin className="h-3.5 w-3.5" />
                                {job.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <IconUsers className="h-3.5 w-3.5" />
                                {job.applicationCount} applications
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs px-2 py-1 rounded font-medium ${
                            job.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                          }`}>
                            {job.isActive ? "Active" : "Inactive"}
                          </span>
                          <IconArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#800020] group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="px-6 py-12 text-center">
                    <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconBriefcase className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">No jobs posted yet</h3>
                    <p className="text-gray-500 mb-4">Start posting jobs to find your next great hire</p>
                    <Link href="/jobs/new">
                      <button className="inline-flex items-center gap-2 px-4 py-2 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
                        <IconPlus className="h-4 w-4" />
                        Post Your First Job
                      </button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-4 space-y-3">
                <Link href="/jobs/new">
                  <button className="group w-full flex items-center justify-between px-4 py-3 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
                    <div className="flex items-center gap-3">
                      <IconPlus className="h-5 w-5" />
                      <span>Post New Job</span>
                    </div>
                    <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/applications">
                  <button className="group w-full flex items-center justify-between px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200 hover:bg-gray-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <IconUsers className="h-5 w-5" />
                      <span>View Applications</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {stats.pendingApplications > 0 && (
                        <span className="text-xs bg-yellow-500 text-white px-2 py-0.5 rounded-full">
                          {stats.pendingApplications}
                        </span>
                      )}
                      <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                </Link>
                <Link href="/jobs/manage">
                  <button className="group w-full flex items-center justify-between px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200 hover:bg-gray-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <IconBriefcase className="h-5 w-5" />
                      <span>Manage Jobs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {stats.activeJobs > 0 && (
                        <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">
                          {stats.activeJobs}
                        </span>
                      )}
                      <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                </Link>
                <Link href={`/profile/${userData?.username}`}>
                  <button className="group w-full flex items-center justify-between px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200 hover:bg-gray-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <IconBuilding className="h-5 w-5" />
                      <span>Company Profile</span>
                    </div>
                    <IconArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </div>

              {/* Hiring Tips */}
              <div className="px-4 pb-4">
                <div className="p-4 bg-gradient-to-br from-[#800020]/5 to-[#800020]/10 rounded-xl border border-[#800020]/20">
                  <div className="flex items-center gap-3 mb-3">
                    <IconSparkles className="h-5 w-5 text-[#800020]" />
                    <span className="font-medium text-gray-900">Hiring Tips</span>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-[#800020]">-</span>
                      Write clear job descriptions
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#800020]">-</span>
                      Respond to applications quickly
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#800020]">-</span>
                      Use skill assessments to filter
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Applications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-8"
        >
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
                <p className="text-sm text-gray-500">Review and respond to candidate applications</p>
              </div>
              <Link href="/applications" className="text-sm text-[#800020] hover:underline font-medium">
                View All
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {applications.length > 0 ? (
                applications.slice(0, 5).map((application) => (
                  <div key={application.id} className="px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <IconUser className="h-5 w-5 text-gray-500" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{application.user.username}</h3>
                        <p className="text-sm text-gray-500">Applied for {application.job.title}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {application.user.skillLevel && (
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded font-medium">
                          {application.user.skillLevel}
                        </span>
                      )}
                      <span className={`text-xs px-2 py-1 rounded font-medium ${
                        application.status === "PENDING" ? "bg-yellow-100 text-yellow-700" :
                        application.status === "ACCEPTED" ? "bg-green-100 text-green-700" :
                        application.status === "REJECTED" ? "bg-red-100 text-red-700" :
                        "bg-gray-100 text-gray-600"
                      }`}>
                        {application.status}
                      </span>
                      <button className="p-2 text-gray-400 hover:text-[#800020] hover:bg-gray-100 rounded-lg transition-colors">
                        <IconEye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-6 py-12 text-center">
                  <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconUsers className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-1">No applications yet</h3>
                  <p className="text-gray-500">Applications will appear here when candidates apply to your jobs</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
