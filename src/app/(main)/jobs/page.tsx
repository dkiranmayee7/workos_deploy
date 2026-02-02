"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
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

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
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
    const saved = localStorage.getItem("savedJobs");
    if (saved) {
      setSavedJobs(new Set(JSON.parse(saved)));
    }
  }, []);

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

  const formatJobType = (type: string) => type.replace("_", " ");

  const getTypeColor = (type: string) => {
    switch (type) {
      case "FULL_TIME": return "text-emerald-400 border-emerald-400/30 bg-emerald-400/10";
      case "INTERNSHIP": return "text-purple-400 border-purple-400/30 bg-purple-400/10";
      case "CONTRACT": return "text-amber-400 border-amber-400/30 bg-amber-400/10";
      case "PART_TIME": return "text-blue-400 border-blue-400/30 bg-blue-400/10";
      default: return "text-neutral-400 border-neutral-400/30 bg-neutral-400/10";
    }
  };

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

      <div className="relative container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Jobs in India</h1>
              <p className="text-neutral-400">
                Discover {stats.total} opportunities at top tech companies
              </p>
            </div>
            <Link href="/jobs/new">
              <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors">
                <IconBriefcase className="h-5 w-5" />
                Post a Job
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl p-4 border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-white rounded-lg flex items-center justify-center">
                <IconBriefcase className="h-5 w-5 text-black" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{stats.total}</div>
                <div className="text-sm text-neutral-400">Total Jobs</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl p-4 border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                <IconTrendingUp className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{stats.fullTime}</div>
                <div className="text-sm text-neutral-400">Full-time</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl p-4 border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <IconWorld className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{stats.remote}</div>
                <div className="text-sm text-neutral-400">Remote</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-xl p-4 border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-red-500 rounded-lg flex items-center justify-center">
                <IconFlame className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{stats.urgent}</div>
                <div className="text-sm text-neutral-400">Urgent Hiring</div>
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
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
            <div className="p-4 flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
                <input
                  type="text"
                  placeholder="Search jobs, companies, or skills..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-all"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setTypeFilter(null)}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    typeFilter === null
                      ? "bg-white text-black"
                      : "bg-white/10 text-neutral-400 hover:bg-white/20"
                  }`}
                >
                  All Jobs
                </button>
                <button
                  onClick={() => setTypeFilter(typeFilter === "FULL_TIME" ? null : "FULL_TIME")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    typeFilter === "FULL_TIME"
                      ? "bg-emerald-500 text-white"
                      : "bg-white/10 text-neutral-400 hover:bg-emerald-500/20 hover:text-emerald-400"
                  }`}
                >
                  Full-time
                </button>
                <button
                  onClick={() => setTypeFilter(typeFilter === "INTERNSHIP" ? null : "INTERNSHIP")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    typeFilter === "INTERNSHIP"
                      ? "bg-purple-500 text-white"
                      : "bg-white/10 text-neutral-400 hover:bg-purple-500/20 hover:text-purple-400"
                  }`}
                >
                  Internship
                </button>
                <button
                  onClick={() => setWorkModeFilter(workModeFilter === "REMOTE" ? null : "REMOTE")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    workModeFilter === "REMOTE"
                      ? "bg-blue-500 text-white"
                      : "bg-white/10 text-neutral-400 hover:bg-blue-500/20 hover:text-blue-400"
                  }`}
                >
                  Remote
                </button>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center gap-2 ${
                    showFilters || hasActiveFilters
                      ? "bg-white text-black"
                      : "bg-white/10 text-neutral-400 hover:bg-white/20"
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
                  <div className="p-4 border-t border-white/10 bg-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="text-sm font-medium text-neutral-400 mb-2 block">Work Mode</label>
                        <select
                          value={workModeFilter || ""}
                          onChange={(e) => setWorkModeFilter(e.target.value as WorkMode || null)}
                          className="w-full px-3 py-2 border border-white/10 rounded-lg bg-white/5 text-white focus:outline-none focus:border-white/30 text-sm"
                        >
                          <option value="">All Modes</option>
                          <option value="ONSITE">On-site</option>
                          <option value="REMOTE">Remote</option>
                          <option value="HYBRID">Hybrid</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-neutral-400 mb-2 block">Experience</label>
                        <select
                          value={experienceFilter || ""}
                          onChange={(e) => setExperienceFilter(e.target.value as ExperienceLevel || null)}
                          className="w-full px-3 py-2 border border-white/10 rounded-lg bg-white/5 text-white focus:outline-none focus:border-white/30 text-sm"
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
                        <label className="text-sm font-medium text-neutral-400 mb-2 block">Location</label>
                        <select
                          value={locationFilter}
                          onChange={(e) => setLocationFilter(e.target.value)}
                          className="w-full px-3 py-2 border border-white/10 rounded-lg bg-white/5 text-white focus:outline-none focus:border-white/30 text-sm"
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
                            className="w-full px-3 py-2 rounded-lg text-sm font-medium bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 flex items-center justify-center gap-1"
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
          <p className="text-sm text-neutral-500">
            Showing <span className="font-medium text-white">{filteredJobs.length}</span> jobs
          </p>
          <button
            onClick={fetchJobs}
            className="text-sm text-neutral-500 hover:text-white flex items-center gap-1"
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
                <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 hover:bg-white/10 transition-all group">
                  <div className="flex gap-4">
                    {/* Company Logo */}
                    <div className="flex-shrink-0">
                      {job.companyLogo ? (
                        <div className="h-14 w-14 rounded-xl bg-white/10 border border-white/10 overflow-hidden">
                          <Image
                            src={job.companyLogo}
                            alt={job.companyName}
                            width={56}
                            height={56}
                            className="object-contain p-1"
                          />
                        </div>
                      ) : (
                        <div className="h-14 w-14 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                          <IconBuilding className="h-7 w-7 text-neutral-500" />
                        </div>
                      )}
                    </div>

                    {/* Job Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            {job.urgentHiring && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-500/20 text-red-400 text-xs font-medium rounded-full border border-red-500/30">
                                <IconFlame className="h-3 w-3" />
                                Urgent
                              </span>
                            )}
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium border ${getTypeColor(job.type)}`}>
                              {formatJobType(job.type)}
                            </span>
                          </div>
                          <Link href={`/jobs/${job.id}`}>
                            <h3 className="text-lg font-semibold text-white hover:text-neutral-300 transition-colors flex items-center gap-2">
                              {job.title}
                              <IconArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </h3>
                          </Link>
                          <p className="text-neutral-400 font-medium">{job.companyName}</p>
                        </div>

                        <button
                          onClick={() => toggleSaveJob(job.id)}
                          className={`p-2 rounded-lg transition-all ${
                            isSaved
                              ? "text-amber-400 bg-amber-400/20"
                              : "text-neutral-600 hover:text-neutral-400 hover:bg-white/10"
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
                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-neutral-500">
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
                          <span className="flex items-center gap-1.5 font-medium text-neutral-300">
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
                            className="px-2.5 py-1 bg-white/10 text-neutral-400 text-xs font-medium rounded-md border border-white/5"
                          >
                            {skill}
                          </span>
                        ))}
                        {job.skills.length > 5 && (
                          <span className="px-2.5 py-1 text-neutral-500 text-xs">
                            +{job.skills.length - 5} more
                          </span>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                        <span className="text-xs text-neutral-500 flex items-center gap-1">
                          <IconClock className="h-3.5 w-3.5" />
                          Posted {new Date(job.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <Link href={`/jobs/${job.id}`}>
                          <button className="px-4 py-2 bg-white text-black text-sm font-medium rounded-lg hover:bg-neutral-200 transition-colors">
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
            className="rounded-xl border border-white/10 bg-white/5 p-12 text-center"
          >
            <div className="h-16 w-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <IconBriefcase className="h-8 w-8 text-neutral-500" />
            </div>
            <h3 className="text-lg font-medium text-white mb-1">No jobs found</h3>
            <p className="text-neutral-500 mb-4">Try adjusting your filters or search terms</p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors"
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
