"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import {
  IconUser,
  IconCalendar,
  IconBrandGithub,
  IconExternalLink,
  IconCode,
  IconTrophy,
  IconFlame,
  IconTarget,
  IconCheck,
  IconArrowRight,
} from "@tabler/icons-react";
import * as Tabs from "@radix-ui/react-tabs";
import Link from "next/link";

export default function ProfilePage() {
  const params = useParams();
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProfile();
  }, [params.username]);

  const fetchProfile = async () => {
    try {
      const res = await fetch(`/api/users/${params.username}`);
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "User not found");
        return;
      }
      const data = await res.json();
      setProfileData(data);
    } catch (err) {
      setError("Failed to fetch profile");
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyStyles = (difficulty: string) => {
    switch (difficulty) {
      case "EASY":
        return "text-emerald-400 border-emerald-400/30 bg-emerald-400/10";
      case "MEDIUM":
        return "text-amber-400 border-amber-400/30 bg-amber-400/10";
      case "HARD":
        return "text-red-400 border-red-400/30 bg-red-400/10";
      default:
        return "text-neutral-400 border-neutral-400/30 bg-neutral-400/10";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-white/20 border-t-white animate-spin" />
      </div>
    );
  }

  if (error || !profileData) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="h-20 w-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <IconUser className="h-10 w-10 text-neutral-500" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">User not found</h2>
          <p className="text-neutral-500 mb-6">{error || "The user you're looking for doesn't exist"}</p>
          <Link href="/problems">
            <button className="px-4 py-2 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors">
              Browse Problems
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const { user, solvedProblems, githubRepos, stats } = profileData;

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

      <div className="relative container mx-auto px-4 py-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Profile Header */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 mb-6">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-black text-3xl font-bold flex-shrink-0">
                {user.username[0].toUpperCase()}
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white mb-2">{user.username}</h1>
                <p className="text-neutral-400 mb-3">{user.email}</p>
                <div className="flex items-center gap-4 text-sm text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <IconCalendar className="h-4 w-4" />
                    Joined {new Date(user.createdAt).toLocaleDateString("en-IN", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  {user.githubUsername && (
                    <a
                      href={`https://github.com/${user.githubUsername}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <IconBrandGithub className="h-4 w-4" />
                      {user.githubUsername}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-xl p-5 border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 bg-white rounded-lg flex items-center justify-center">
                  <IconCode className="h-5 w-5 text-black" />
                </div>
                <IconTrophy className="h-5 w-5 text-neutral-600" />
              </div>
              <div className="text-2xl font-bold text-white">{stats.total}</div>
              <div className="text-neutral-400 text-sm">Total Solved</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-xl p-5 border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <IconCheck className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{stats.easy}</div>
              <div className="text-neutral-400 text-sm">Easy</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-xl p-5 border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 bg-amber-500 rounded-lg flex items-center justify-center">
                  <IconFlame className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{stats.medium}</div>
              <div className="text-neutral-400 text-sm">Medium</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="rounded-xl p-5 border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 bg-red-500 rounded-lg flex items-center justify-center">
                  <IconTarget className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{stats.hard}</div>
              <div className="text-neutral-400 text-sm">Hard</div>
            </motion.div>
          </div>

          {/* Tabs */}
          <Tabs.Root defaultValue="problems">
            <Tabs.List className="flex gap-2 mb-6">
              <Tabs.Trigger
                value="problems"
                className="px-4 py-2.5 rounded-lg font-medium text-sm transition-all data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-white/10 data-[state=inactive]:text-neutral-400 data-[state=inactive]:hover:bg-white/20"
              >
                Solved Problems
              </Tabs.Trigger>
              <Tabs.Trigger
                value="github"
                className="px-4 py-2.5 rounded-lg font-medium text-sm transition-all data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-white/10 data-[state=inactive]:text-neutral-400 data-[state=inactive]:hover:bg-white/20"
              >
                GitHub Repos
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="problems">
              <div className="space-y-3">
                {solvedProblems.map((problem: any) => (
                  <motion.div
                    key={problem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <Link
                          href={`/problems/${problem.id}`}
                          className="text-white font-medium hover:text-neutral-300 transition-colors flex items-center gap-2"
                        >
                          {problem.title}
                          <IconArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </Link>
                        <p className="text-sm text-neutral-500 mt-1">
                          Solved {new Date(problem.solvedAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-md text-xs font-medium border ${getDifficultyStyles(problem.difficulty)}`}>
                        {problem.difficulty.charAt(0) + problem.difficulty.slice(1).toLowerCase()}
                      </span>
                    </div>
                  </motion.div>
                ))}
                {solvedProblems.length === 0 && (
                  <div className="rounded-xl border border-white/10 bg-white/5 p-12 text-center">
                    <div className="h-16 w-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconCode className="h-8 w-8 text-neutral-500" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-1">No problems solved yet</h3>
                    <p className="text-neutral-500 mb-4">Start solving problems to see them here</p>
                    <Link href="/problems">
                      <button className="px-4 py-2 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors">
                        Browse Problems
                      </button>
                    </Link>
                  </div>
                )}
              </div>
            </Tabs.Content>

            <Tabs.Content value="github">
              <div className="space-y-3">
                {githubRepos.map((repo: any) => (
                  <motion.div
                    key={repo.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white font-medium hover:text-neutral-300 transition-colors flex items-center gap-2"
                        >
                          {repo.repoName}
                          <IconExternalLink className="h-4 w-4 text-neutral-500" />
                        </a>
                        {repo.description && (
                          <p className="text-sm text-neutral-500 mt-1 line-clamp-2">
                            {repo.description}
                          </p>
                        )}
                        <div className="flex items-center gap-4 mt-3 text-sm text-neutral-500">
                          <span className="flex items-center gap-1">
                            <span className="text-amber-400">★</span>
                            {repo.stars}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="text-neutral-400">⑂</span>
                            {repo.forks}
                          </span>
                          {repo.language && (
                            <span className="px-2 py-0.5 bg-white/10 rounded-md text-xs text-neutral-400">
                              {repo.language}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {githubRepos.length === 0 && (
                  <div className="rounded-xl border border-white/10 bg-white/5 p-12 text-center">
                    <div className="h-16 w-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconBrandGithub className="h-8 w-8 text-neutral-500" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-1">No GitHub repositories</h3>
                    <p className="text-neutral-500 mb-4">Connect GitHub in settings to show your repos</p>
                    <Link href="/settings">
                      <button className="px-4 py-2 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors">
                        Go to Settings
                      </button>
                    </Link>
                  </div>
                )}
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </motion.div>
      </div>
    </div>
  );
}
