"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import {
  IconBrandGithub,
  IconStar,
  IconGitFork,
  IconCode,
  IconExternalLink,
  IconRefresh,
  IconLoader2,
  IconSparkles,
  IconChartBar,
  IconBulb,
  IconTrendingUp,
  IconAlertCircle,
  IconCheck,
  IconX,
  IconSearch,
  IconFilter,
} from "@tabler/icons-react";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";

interface GitHubRepo {
  id: string;
  repoName: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  url: string;
  lastSyncedAt: string;
}

interface UserData {
  githubUsername: string | null;
  skillLevel: string | null;
}

interface AIAnalysis {
  summary: string;
  strengths: string[];
  improvements: string[];
  techStack: string[];
  recommendations: string;
}

export default function GitHubPage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);
  const [repoAnalysis, setRepoAnalysis] = useState<string | null>(null);
  const [analyzingRepo, setAnalyzingRepo] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [languageFilter, setLanguageFilter] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch("/api/auth/me"),
        fetch("/api/github/repos"),
      ]);

      if (userRes.ok) {
        const userData = await userRes.json();
        setUserData(userData);
      }

      if (reposRes.ok) {
        const reposData = await reposRes.json();
        setRepos(Array.isArray(reposData) ? reposData : []);
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnectGitHub = () => {
    window.location.href = "/api/github/connect";
  };

  const handleSyncRepos = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/github/repos/sync", { method: "POST" });
      if (res.ok) {
        toast.success("Repositories synced!");
        fetchData();
      } else {
        toast.error("Failed to sync repositories");
      }
    } catch (error) {
      toast.error("Failed to sync repositories");
    } finally {
      setSyncing(false);
    }
  };

  const handleAnalyzeProfile = async () => {
    if (repos.length === 0) {
      toast.error("No repositories to analyze");
      return;
    }

    setAnalyzing(true);
    try {
      const res = await fetch("/api/ai/github/analyze-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repos }),
      });

      if (res.ok) {
        const data = await res.json();
        setAiAnalysis(data);
      } else {
        toast.error("Failed to analyze profile");
      }
    } catch (error) {
      toast.error("Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleAnalyzeRepo = async (repo: GitHubRepo) => {
    setSelectedRepo(repo);
    setAnalyzingRepo(true);
    setRepoAnalysis(null);

    try {
      const res = await fetch("/api/ai/github/analyze-repo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repo, githubUsername: userData?.githubUsername }),
      });

      if (res.ok) {
        const data = await res.json();
        setRepoAnalysis(data.analysis);
      } else {
        toast.error("Failed to analyze repository");
      }
    } catch (error) {
      toast.error("Analysis failed");
    } finally {
      setAnalyzingRepo(false);
    }
  };

  const languages = [...new Set(repos.map((r) => r.language).filter(Boolean))];
  const totalStars = repos.reduce((sum, r) => sum + r.stars, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks, 0);

  const filteredRepos = repos.filter((repo) => {
    const matchesSearch =
      repo.repoName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLanguage = !languageFilter || repo.language === languageFilter;
    return matchesSearch && matchesLanguage;
  });

  const getLanguageColor = (language: string | null) => {
    const colors: Record<string, string> = {
      JavaScript: "bg-yellow-400",
      TypeScript: "bg-blue-500",
      Python: "bg-green-500",
      Java: "bg-red-500",
      Go: "bg-cyan-500",
      Rust: "bg-orange-500",
      Ruby: "bg-red-400",
      PHP: "bg-purple-500",
      "C++": "bg-pink-500",
      C: "bg-gray-500",
      "C#": "bg-purple-400",
      Swift: "bg-orange-400",
      Kotlin: "bg-purple-600",
      HTML: "bg-orange-600",
      CSS: "bg-blue-400",
    };
    return colors[language || ""] || "bg-gray-400";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gray-200 border-t-[#800020] animate-spin" />
      </div>
    );
  }

  if (!userData?.githubUsername) {
    return (
      <div className="min-h-screen bg-white">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 py-16 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <IconBrandGithub className="h-12 w-12 text-gray-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Connect Your GitHub</h1>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Link your GitHub account to showcase your projects, get AI-powered insights, and enhance your developer profile.
            </p>
            <button
              onClick={handleConnectGitHub}
              className="inline-flex items-center gap-3 px-6 py-3 bg-[#800020] text-white rounded-xl font-medium hover:bg-[#9a1a3a] transition-colors"
            >
              <IconBrandGithub className="h-5 w-5" />
              Connect GitHub Account
            </button>

            <div className="mt-12 grid grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <IconCode className="h-8 w-8 text-[#800020] mx-auto mb-2" />
                <h3 className="font-medium text-gray-900">Showcase Projects</h3>
                <p className="text-sm text-gray-500">Display your repos on profile</p>
              </div>
              <div className="p-4">
                <IconSparkles className="h-8 w-8 text-[#800020] mx-auto mb-2" />
                <h3 className="font-medium text-gray-900">AI Analysis</h3>
                <p className="text-sm text-gray-500">Get insights on your code</p>
              </div>
              <div className="p-4">
                <IconTrendingUp className="h-8 w-8 text-[#800020] mx-auto mb-2" />
                <h3 className="font-medium text-gray-900">Track Growth</h3>
                <p className="text-sm text-gray-500">Monitor your progress</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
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
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 bg-gray-900 rounded-xl flex items-center justify-center">
                <IconBrandGithub className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">GitHub</h1>
                <p className="text-gray-500">
                  Connected as{" "}
                  <a
                    href={`https://github.com/${userData.githubUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#800020] hover:underline font-medium"
                  >
                    @{userData.githubUsername}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSyncRepos}
                disabled={syncing}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200 hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                {syncing ? (
                  <IconLoader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <IconRefresh className="h-4 w-4" />
                )}
                {syncing ? "Syncing..." : "Sync Repos"}
              </button>
              <button
                onClick={handleAnalyzeProfile}
                disabled={analyzing || repos.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors disabled:opacity-50"
              >
                {analyzing ? (
                  <IconLoader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <IconSparkles className="h-4 w-4" />
                )}
                {analyzing ? "Analyzing..." : "AI Profile Analysis"}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-gray-900 rounded-lg flex items-center justify-center">
                <IconCode className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{repos.length}</div>
            <div className="text-gray-500 text-sm">Repositories</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <IconStar className="h-5 w-5 text-yellow-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{totalStars}</div>
            <div className="text-gray-500 text-sm">Total Stars</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <IconGitFork className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{totalForks}</div>
            <div className="text-gray-500 text-sm">Total Forks</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <IconChartBar className="h-5 w-5 text-purple-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{languages.length}</div>
            <div className="text-gray-500 text-sm">Languages</div>
          </motion.div>
        </div>

        {/* AI Analysis Section */}
        <AnimatePresence>
          {aiAnalysis && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
            >
              <div className="rounded-xl border border-[#800020]/20 bg-gradient-to-br from-[#800020]/5 to-white overflow-hidden">
                <div className="px-6 py-4 border-b border-[#800020]/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <IconSparkles className="h-5 w-5 text-[#800020]" />
                    <h2 className="text-lg font-semibold text-gray-900">AI Profile Analysis</h2>
                  </div>
                  <button
                    onClick={() => setAiAnalysis(null)}
                    className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <IconX className="h-4 w-4 text-gray-500" />
                  </button>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 mb-6">{aiAnalysis.summary}</p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <IconCheck className="h-5 w-5 text-green-500" />
                        Strengths
                      </h3>
                      <ul className="space-y-2">
                        {aiAnalysis.strengths.map((strength, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="h-1.5 w-1.5 bg-green-500 rounded-full mt-2" />
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <IconBulb className="h-5 w-5 text-yellow-500" />
                        Areas to Improve
                      </h3>
                      <ul className="space-y-2">
                        {aiAnalysis.improvements.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="h-1.5 w-1.5 bg-yellow-500 rounded-full mt-2" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-3">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {aiAnalysis.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-[#800020]/5 rounded-xl">
                    <h3 className="font-semibold text-gray-900 mb-2">Recommendations</h3>
                    <p className="text-sm text-gray-600">{aiAnalysis.recommendations}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search repositories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setLanguageFilter(null)}
                className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                  !languageFilter
                    ? "bg-[#800020] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                All
              </button>
              {languages.slice(0, 5).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguageFilter(lang === languageFilter ? null : lang)}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center gap-2 ${
                    languageFilter === lang
                      ? "bg-[#800020] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${getLanguageColor(lang)}`} />
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Repositories Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRepos.map((repo, idx) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.05 }}
                className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow group"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-gray-900 hover:text-[#800020] transition-colors flex items-center gap-2"
                      >
                        {repo.repoName}
                        <IconExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </div>
                    <button
                      onClick={() => handleAnalyzeRepo(repo)}
                      className="p-1.5 text-gray-400 hover:text-[#800020] hover:bg-[#800020]/10 rounded-lg transition-colors"
                      title="Analyze with AI"
                    >
                      <IconSparkles className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {repo.description || "No description available"}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {repo.language && (
                        <div className="flex items-center gap-1.5">
                          <span className={`h-3 w-3 rounded-full ${getLanguageColor(repo.language)}`} />
                          <span className="text-xs text-gray-600">{repo.language}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-gray-500">
                        <IconStar className="h-4 w-4" />
                        <span className="text-xs">{repo.stars}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-500">
                        <IconGitFork className="h-4 w-4" />
                        <span className="text-xs">{repo.forks}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredRepos.length === 0 && (
            <div className="text-center py-16">
              <IconCode className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No repositories found</h3>
              <p className="text-gray-500">
                {repos.length === 0
                  ? "Sync your GitHub to see repositories"
                  : "Try a different search or filter"}
              </p>
            </div>
          )}
        </motion.div>

        {/* Repo Analysis Modal */}
        <AnimatePresence>
          {selectedRepo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedRepo(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <IconSparkles className="h-5 w-5 text-[#800020]" />
                    <div>
                      <h2 className="font-semibold text-gray-900">{selectedRepo.repoName}</h2>
                      <p className="text-sm text-gray-500">AI Analysis</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedRepo(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <IconX className="h-5 w-5 text-gray-500" />
                  </button>
                </div>
                <div className="p-6 overflow-y-auto max-h-[60vh]">
                  {analyzingRepo ? (
                    <div className="flex flex-col items-center justify-center py-12">
                      <IconLoader2 className="h-10 w-10 animate-spin text-[#800020] mb-4" />
                      <p className="text-gray-500">Analyzing repository...</p>
                    </div>
                  ) : repoAnalysis ? (
                    <div className="prose prose-sm max-w-none">
                      <ReactMarkdown>{repoAnalysis}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-8">
                      Failed to analyze repository
                    </p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
