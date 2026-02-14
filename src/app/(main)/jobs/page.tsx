"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  IconSearch,
  IconMapPin,
  IconCurrencyRupee,
  IconClock,
  IconBriefcase,
  IconFilter,
  IconX,
  IconBookmark,
  IconBookmarkFilled,
  IconArrowRight,
  IconBuilding,
  IconUsers,
  IconHome,
  IconWorld,
  IconFlame,
  IconRefresh,
  IconTrendingUp,
} from "@tabler/icons-react";
import { AIJobAssistant } from "@/components/jobs/AIJobAssistant";

interface Job {
  id: string;
  title: string;
  companyName: string;
  companyLogo: string | null;
  description: string;
  location: string;
  type: string;
  workMode: string;
  experienceLevel: string;
  minExperience: number;
  maxExperience: number | null;
  salary: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  skills: string[];
  benefits: string[];
  requirements: string[];
  applicationCount: number;
  urgentHiring: boolean;
  createdAt: string;
  company: {
    username: string;
  };
}

type JobType = "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERNSHIP";
type WorkMode = "ONSITE" | "REMOTE" | "HYBRID";
type ExperienceLevel = "FRESHER" | "ENTRY" | "MID" | "SENIOR" | "LEAD";

interface UserData {
  role?: string;
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<JobType | null>(null);
  const [workModeFilter, setWorkModeFilter] = useState<WorkMode | null>(null);
  const [experienceFilter, setExperienceFilter] = useState<ExperienceLevel | null>(null);
  const [locationFilter, setLocationFilter] = useState<string>("");
  const [showFilters, setShowFilters] = useState(false);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
    fetchUserData();
    const saved = localStorage.getItem("savedJobs");
    if (saved) {
      setSavedJobs(new Set(JSON.parse(saved)));
    }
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
    }
  };

  const isCompany = userData?.role === "COMPANY";

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
      setJobs(data);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const locations = useMemo(() => {
    const locs = new Set(jobs.map((j) => j.location.split(",")[0].trim()));
    return Array.from(locs).sort();
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    let filtered = [...jobs];

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (j) =>
          j.title.toLowerCase().includes(searchLower) ||
          j.companyName.toLowerCase().includes(searchLower) ||
          j.skills.some((s) => s.toLowerCase().includes(searchLower))
      );
    }

    if (typeFilter) {
      filtered = filtered.filter((j) => j.type === typeFilter);
    }

    if (workModeFilter) {
      filtered = filtered.filter((j) => j.workMode === workModeFilter);
    }

    if (experienceFilter) {
      filtered = filtered.filter((j) => j.experienceLevel === experienceFilter);
    }

    if (locationFilter) {
      filtered = filtered.filter((j) => j.location.includes(locationFilter));
    }

    return filtered;
  }, [jobs, search, typeFilter, workModeFilter, experienceFilter, locationFilter]);

  const stats = useMemo(() => ({
    total: jobs.length,
    fullTime: jobs.filter((j) => j.type === "FULL_TIME").length,
    remote: jobs.filter((j) => j.workMode === "REMOTE").length,
    urgent: jobs.filter((j) => j.urgentHiring).length,
  }), [jobs]);

  const toggleSaveJob = (id: string) => {
    const newSaved = new Set(savedJobs);
    if (newSaved.has(id)) {
      newSaved.delete(id);
    } else {
      newSaved.add(id);
    }
    setSavedJobs(newSaved);
    localStorage.setItem("savedJobs", JSON.stringify(Array.from(newSaved)));
  };

  const clearFilters = () => {
    setSearch("");
    setTypeFilter(null);
    setWorkModeFilter(null);
    setExperienceFilter(null);
    setLocationFilter("");
  };

  const hasActiveFilters = search || typeFilter || workModeFilter || experienceFilter || locationFilter;

  const getWorkModeIcon = (mode: string) => {
    switch (mode) {
      case "REMOTE": return IconWorld;
      case "HYBRID": return IconHome;
      default: return IconBuilding;
    }
  };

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

  const formatJobType = (type: string) => type.replace("_", " ");

  const getTypeColor = (type: string) => {
    switch (type) {
      case "FULL_TIME": return "text-blue-700 border-blue-200 bg-blue-50";
      case "INTERNSHIP": return "text-purple-700 border-purple-200 bg-purple-50";
      case "CONTRACT": return "text-orange-700 border-orange-200 bg-orange-50";
      case "PART_TIME": return "text-green-700 border-green-200 bg-green-50";
      default: return "text-gray-600 border-gray-200 bg-gray-50";
    }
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Jobs in India</h1>
              <p className="text-gray-500">
                Discover {stats.total} opportunities at top tech companies
              </p>
            </div>
            {isCompany && (
              <Link href="/jobs/new">
                <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
                  <IconBriefcase className="h-5 w-5" />
                  Post a Job
                </button>
              </Link>
            )}
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-[#800020] rounded-lg flex items-center justify-center">
                <IconBriefcase className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                <div className="text-sm text-gray-500">Total Jobs</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <IconTrendingUp className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stats.fullTime}</div>
                <div className="text-sm text-gray-500">Full-time</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                <IconWorld className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stats.remote}</div>
                <div className="text-sm text-gray-500">Remote</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-red-100 rounded-lg flex items-center justify-center">
                <IconFlame className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stats.urgent}</div>
                <div className="text-sm text-gray-500">Urgent Hiring</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="p-4 flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search jobs, companies, or skills..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20 transition-all"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setTypeFilter(null)}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    typeFilter === null
                      ? "bg-[#800020] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  All Jobs
                </button>
                <button
                  onClick={() => setTypeFilter(typeFilter === "FULL_TIME" ? null : "FULL_TIME")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    typeFilter === "FULL_TIME"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-blue-100"
                  }`}
                >
                  Full-time
                </button>
                <button
                  onClick={() => setTypeFilter(typeFilter === "INTERNSHIP" ? null : "INTERNSHIP")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    typeFilter === "INTERNSHIP"
                      ? "bg-purple-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-purple-100"
                  }`}
                >
                  Internship
                </button>
                <button
                  onClick={() => setWorkModeFilter(workModeFilter === "REMOTE" ? null : "REMOTE")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    workModeFilter === "REMOTE"
                      ? "bg-green-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-green-100"
                  }`}
                >
                  Remote
                </button>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center gap-2 ${
                    showFilters || hasActiveFilters
                      ? "bg-[#800020] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <IconFilter className="h-4 w-4" />
                  More Filters
                </button>
              </div>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 border-t border-gray-200 bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500 mb-2 block">Work Mode</label>
                        <select
                          value={workModeFilter || ""}
                          onChange={(e) => setWorkModeFilter(e.target.value as WorkMode || null)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-gray-300 text-sm"
                        >
                          <option value="">All Modes</option>
                          <option value="ONSITE">On-site</option>
                          <option value="REMOTE">Remote</option>
                          <option value="HYBRID">Hybrid</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-500 mb-2 block">Experience</label>
                        <select
                          value={experienceFilter || ""}
                          onChange={(e) => setExperienceFilter(e.target.value as ExperienceLevel || null)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-gray-300 text-sm"
                        >
                          <option value="">All Levels</option>
                          <option value="FRESHER">Fresher (0-1 years)</option>
                          <option value="ENTRY">Entry (1-2 years)</option>
                          <option value="MID">Mid (2-5 years)</option>
                          <option value="SENIOR">Senior (5-8 years)</option>
                          <option value="LEAD">Lead (8+ years)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-500 mb-2 block">Location</label>
                        <select
                          value={locationFilter}
                          onChange={(e) => setLocationFilter(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-gray-300 text-sm"
                        >
                          <option value="">All Locations</option>
                          {locations.map((loc) => (
                            <option key={loc} value={loc}>{loc}</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-end">
                        {hasActiveFilters && (
                          <button
                            onClick={clearFilters}
                            className="w-full px-3 py-2 rounded-lg text-sm font-medium bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 flex items-center justify-center gap-1"
                          >
                            <IconX className="h-4 w-4" />
                            Clear All
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="flex items-center justify-between mb-4"
        >
          <p className="text-sm text-gray-500">
            Showing <span className="font-medium text-gray-900">{filteredJobs.length}</span> jobs
          </p>
          <button
            onClick={fetchJobs}
            className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
          >
            <IconRefresh className="h-4 w-4" />
            Refresh
          </button>
        </motion.div>

        {/* Job Listings */}
        <div className="space-y-4">
          {filteredJobs.map((job, index) => {
            const WorkModeIcon = getWorkModeIcon(job.workMode);
            const isSaved = savedJobs.has(job.id);

            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.05, 0.5) }}
              >
                <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6 hover:shadow-md transition-all group">
                  <div className="flex gap-4">
                    {/* Company Logo */}
                    <div className="flex-shrink-0">
                      {(() => {
                        const color = getCompanyColor(job.companyName);
                        return (
                          <div className={`h-14 w-14 rounded-xl ${color.bg} flex items-center justify-center shadow-sm`}>
                            <span className={`text-lg font-bold ${color.text}`}>
                              {getCompanyInitials(job.companyName)}
                            </span>
                          </div>
                        );
                      })()}
                    </div>

                    {/* Job Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            {job.urgentHiring && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-600 text-xs font-medium rounded-full border border-red-200">
                                <IconFlame className="h-3 w-3" />
                                Urgent
                              </span>
                            )}
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium border ${getTypeColor(job.type)}`}>
                              {formatJobType(job.type)}
                            </span>
                          </div>
                          <Link href={`/jobs/${job.id}`}>
                            <h3 className="text-lg font-semibold text-gray-900 hover:text-[#800020] transition-colors flex items-center gap-2">
                              {job.title}
                              <IconArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </h3>
                          </Link>
                          <p className="text-gray-600 font-medium">{job.companyName}</p>
                        </div>

                        <button
                          onClick={() => toggleSaveJob(job.id)}
                          className={`p-2 rounded-lg transition-all ${
                            isSaved
                              ? "text-[#800020] bg-red-50"
                              : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          {isSaved ? (
                            <IconBookmarkFilled className="h-5 w-5" />
                          ) : (
                            <IconBookmark className="h-5 w-5" />
                          )}
                        </button>
                      </div>

                      {/* Meta Info */}
                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1.5">
                          <IconMapPin className="h-4 w-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <WorkModeIcon className="h-4 w-4" />
                          {job.workMode.charAt(0) + job.workMode.slice(1).toLowerCase()}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <IconUsers className="h-4 w-4" />
                          {job.minExperience}-{job.maxExperience || "10+"} years
                        </span>
                        {job.salary && (
                          <span className="flex items-center gap-1.5 font-medium text-gray-700">
                            <IconCurrencyRupee className="h-4 w-4" />
                            {job.salary}
                          </span>
                        )}
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        {job.skills.slice(0, 5).map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                        {job.skills.length > 5 && (
                          <span className="px-2.5 py-1 text-gray-400 text-xs">
                            +{job.skills.length - 5} more
                          </span>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <IconClock className="h-3.5 w-3.5" />
                          Posted {new Date(job.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <Link href={`/jobs/${job.id}`}>
                          <button className="px-4 py-2 bg-[#800020] text-white text-sm font-medium rounded-lg hover:bg-[#9a1a3a] transition-colors">
                            View Details
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm"
          >
            <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <IconBriefcase className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No jobs found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors"
            >
              <IconRefresh className="h-4 w-4" />
              Reset Filters
            </button>
          </motion.div>
        )}

        {/* AI Assistant */}
        <AIJobAssistant jobs={filteredJobs} />
      </div>
    </div>
  );
}
