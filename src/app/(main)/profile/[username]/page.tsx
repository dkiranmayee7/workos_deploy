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
  IconBuilding,
  IconBriefcase,
  IconUsers,
  IconWorld,
  IconMapPin,
  IconEye,
  IconEyeOff,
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
        return "text-green-700 border-green-300 bg-green-50";
      case "MEDIUM":
        return "text-yellow-700 border-yellow-300 bg-yellow-50";
      case "HARD":
        return "text-red-700 border-red-300 bg-red-50";
      default:
        return "text-gray-600 border-gray-300 bg-gray-50";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gray-200 border-t-[#800020] animate-spin" />
      </div>
    );
  }

  if (error || !profileData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <IconUser className="h-10 w-10 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">User not found</h2>
          <p className="text-gray-500 mb-6">{error || "The user you're looking for doesn't exist"}</p>
          <Link href="/problems">
            <button className="px-4 py-2 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
              Browse Problems
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const { user, solvedProblems, githubRepos, stats, isCompany, jobs } = profileData;

  // Company profile view
  if (isCompany) {
    return (
      <div className="min-h-screen bg-white">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 py-8 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Company Header */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-8 mb-6">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-[#800020] rounded-2xl flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
                  {(user.companyName || user.username)[0].toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-gray-900">{user.companyName || user.username}</h1>
                    <span className="px-2 py-0.5 bg-[#800020]/10 text-[#800020] rounded-full text-xs font-medium">
                      Company
                    </span>
                  </div>
                  {user.companyDescription && (
                    <p className="text-gray-600 mb-3">{user.companyDescription}</p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <IconCalendar className="h-4 w-4" />
                      Joined {new Date(user.createdAt).toLocaleDateString("en-IN", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    {user.companyWebsite && (
                      <a
                        href={user.companyWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-gray-900 transition-colors"
                      >
                        <IconWorld className="h-4 w-4" />
                        Website
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Company Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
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
                transition={{ delay: 0.15 }}
                className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <IconEye className="h-5 w-5 text-green-600" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">{stats.activeJobs}</div>
                <div className="text-gray-500 text-sm">Active Jobs</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <IconUsers className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">{stats.totalApplications}</div>
                <div className="text-gray-500 text-sm">Total Applications</div>
              </motion.div>
            </div>

            {/* Jobs List */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h2 className="text-lg font-semibold text-gray-900">Posted Jobs</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {jobs && jobs.length > 0 ? (
                  jobs.map((job: any) => (
                    <Link key={job.id} href={`/jobs/${job.id}`}>
                      <div className="px-6 py-4 hover:bg-gray-50 transition-colors group">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-3">
                              <h3 className="text-gray-900 font-medium group-hover:text-[#800020] transition-colors">
                                {job.title}
                              </h3>
                              {job.isActive ? (
                                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                                  Active
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full font-medium">
                                  Inactive
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <IconMapPin className="h-3.5 w-3.5" />
                                {job.location}
                              </span>
                              <span>{job.workMode}</span>
                              <span>{job.type.replace("_", " ")}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-gray-900 font-medium">{job.applicationCount}</div>
                            <div className="text-xs text-gray-500">applications</div>
                          </div>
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
                    <p className="text-gray-500 mb-4">This company hasn't posted any jobs</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Student profile view
  return (
    <div className="min-h-screen bg-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Profile Header */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-8 mb-6">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-[#800020] rounded-2xl flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
                {user.username[0].toUpperCase()}
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.username}</h1>
                <p className="text-gray-500 mb-3">{user.email}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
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
                      className="flex items-center gap-1.5 hover:text-gray-900 transition-colors"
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
              className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 bg-[#800020] rounded-lg flex items-center justify-center">
                  <IconCode className="h-5 w-5 text-white" />
                </div>
                <IconTrophy className="h-5 w-5 text-gray-300" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-gray-500 text-sm">Total Solved</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <IconCheck className="h-5 w-5 text-green-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.easy}</div>
              <div className="text-gray-500 text-sm">Easy</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <IconFlame className="h-5 w-5 text-yellow-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.medium}</div>
              <div className="text-gray-500 text-sm">Medium</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="rounded-xl p-5 border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <IconTarget className="h-5 w-5 text-red-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.hard}</div>
              <div className="text-gray-500 text-sm">Hard</div>
            </motion.div>
          </div>

          {/* Tabs */}
          <Tabs.Root defaultValue="problems">
            <Tabs.List className="flex gap-2 mb-6">
              <Tabs.Trigger
                value="problems"
                className="px-4 py-2.5 rounded-lg font-medium text-sm transition-all data-[state=active]:bg-[#800020] data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-600 data-[state=inactive]:hover:bg-gray-200"
              >
                Solved Problems
              </Tabs.Trigger>
              <Tabs.Trigger
                value="github"
                className="px-4 py-2.5 rounded-lg font-medium text-sm transition-all data-[state=active]:bg-[#800020] data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-600 data-[state=inactive]:hover:bg-gray-200"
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
                    className="rounded-xl border border-gray-200 bg-white shadow-sm p-4 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <Link
                          href={`/problems/${problem.id}`}
                          className="text-gray-900 font-medium hover:text-[#800020] transition-colors flex items-center gap-2"
                        >
                          {problem.title}
                          <IconArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </Link>
                        <p className="text-sm text-gray-500 mt-1">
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
                  <div className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm">
                    <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconCode className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">No problems solved yet</h3>
                    <p className="text-gray-500 mb-4">Start solving problems to see them here</p>
                    <Link href="/problems">
                      <button className="px-4 py-2 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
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
                    className="rounded-xl border border-gray-200 bg-white shadow-sm p-4 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-900 font-medium hover:text-[#800020] transition-colors flex items-center gap-2"
                        >
                          {repo.repoName}
                          <IconExternalLink className="h-4 w-4 text-gray-400" />
                        </a>
                        {repo.description && (
                          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                            {repo.description}
                          </p>
                        )}
                        <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <span className="text-yellow-500">★</span>
                            {repo.stars}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="text-gray-400">⑂</span>
                            {repo.forks}
                          </span>
                          {repo.language && (
                            <span className="px-2 py-0.5 bg-gray-100 rounded-md text-xs text-gray-600">
                              {repo.language}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {githubRepos.length === 0 && (
                  <div className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm">
                    <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconBrandGithub className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">No GitHub repositories</h3>
                    <p className="text-gray-500 mb-4">Connect GitHub in settings to show your repos</p>
                    <Link href="/settings">
                      <button className="px-4 py-2 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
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
