"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  IconBriefcase,
  IconPlus,
  IconMapPin,
  IconUsers,
  IconClock,
  IconEdit,
  IconTrash,
  IconEye,
  IconToggleLeft,
  IconToggleRight,
  IconArrowLeft,
  IconSearch,
} from "@tabler/icons-react";
import toast from "react-hot-toast";

interface Job {
  id: string;
  title: string;
  companyName: string;
  location: string;
  type: string;
  workMode: string;
  applicationCount: number;
  isActive: boolean;
  createdAt: string;
}

export default function ManageJobsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs/company");
      if (res.ok) {
        const data = await res.json();
        setJobs(Array.isArray(data) ? data : []);
      } else if (res.status === 403) {
        toast.error("Only companies can access this page");
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleJobStatus = async (jobId: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/jobs/${jobId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !currentStatus }),
      });

      if (res.ok) {
        setJobs(jobs.map((j) => (j.id === jobId ? { ...j, isActive: !currentStatus } : j)));
        toast.success(`Job ${!currentStatus ? "activated" : "deactivated"}`);
      } else {
        toast.error("Failed to update job status");
      }
    } catch (error) {
      toast.error("Failed to update job status");
    }
  };

  const deleteJob = async (jobId: string) => {
    if (!confirm("Are you sure you want to delete this job? This action cannot be undone.")) {
      return;
    }

    try {
      const res = await fetch(`/api/jobs/${jobId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setJobs(jobs.filter((j) => j.id !== jobId));
        toast.success("Job deleted successfully");
      } else {
        toast.error("Failed to delete job");
      }
    } catch (error) {
      toast.error("Failed to delete job");
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" ||
      (filter === "active" && job.isActive) ||
      (filter === "inactive" && !job.isActive);
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: jobs.length,
    active: jobs.filter((j) => j.isActive).length,
    inactive: jobs.filter((j) => !j.isActive).length,
    totalApplications: jobs.reduce((sum, j) => sum + j.applicationCount, 0),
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
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4">
            <IconArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">Manage Jobs</h1>
              <p className="text-gray-500">View and manage all your job postings</p>
            </div>
            <Link href="/jobs/new">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
                <IconPlus className="h-5 w-5" />
                Post New Job
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-gray-500 text-sm">Total Jobs</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="text-2xl font-bold text-green-600">{stats.active}</div>
            <div className="text-gray-500 text-sm">Active</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="text-2xl font-bold text-gray-500">{stats.inactive}</div>
            <div className="text-gray-500 text-sm">Inactive</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="text-2xl font-bold text-blue-600">{stats.totalApplications}</div>
            <div className="text-gray-500 text-sm">Total Applications</div>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-6"
        >
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search jobs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20 transition-all"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    filter === "all"
                      ? "bg-[#800020] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  All ({stats.total})
                </button>
                <button
                  onClick={() => setFilter("active")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    filter === "active"
                      ? "bg-green-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-green-100"
                  }`}
                >
                  Active ({stats.active})
                </button>
                <button
                  onClick={() => setFilter("inactive")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    filter === "inactive"
                      ? "bg-gray-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  Inactive ({stats.inactive})
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Jobs List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            {filteredJobs.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {filteredJobs.map((job) => (
                  <div key={job.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`h-2 w-2 rounded-full ${job.isActive ? "bg-green-500" : "bg-gray-400"}`} />
                          <h3 className="font-semibold text-gray-900">{job.title}</h3>
                          <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                            job.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                          }`}>
                            {job.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <IconMapPin className="h-4 w-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <IconBriefcase className="h-4 w-4" />
                            {job.type.replace("_", " ")}
                          </span>
                          <span className="flex items-center gap-1">
                            <IconUsers className="h-4 w-4" />
                            {job.applicationCount} applications
                          </span>
                          <span className="flex items-center gap-1">
                            <IconClock className="h-4 w-4" />
                            {new Date(job.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link href={`/jobs/${job.id}`}>
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                            <IconEye className="h-5 w-5" />
                          </button>
                        </Link>
                        <Link href={`/jobs/${job.id}/edit`}>
                          <button className="p-2 text-gray-400 hover:text-[#800020] hover:bg-[#800020]/10 rounded-lg transition-colors" title="Edit">
                            <IconEdit className="h-5 w-5" />
                          </button>
                        </Link>
                        <button
                          onClick={() => toggleJobStatus(job.id, job.isActive)}
                          className={`p-2 rounded-lg transition-colors ${
                            job.isActive
                              ? "text-green-500 hover:text-gray-500 hover:bg-gray-100"
                              : "text-gray-400 hover:text-green-500 hover:bg-green-50"
                          }`}
                          title={job.isActive ? "Deactivate" : "Activate"}
                        >
                          {job.isActive ? (
                            <IconToggleRight className="h-5 w-5" />
                          ) : (
                            <IconToggleLeft className="h-5 w-5" />
                          )}
                        </button>
                        <button
                          onClick={() => deleteJob(job.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <IconTrash className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconBriefcase className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">
                  {jobs.length === 0 ? "No jobs posted yet" : "No jobs match your filters"}
                </h3>
                <p className="text-gray-500 mb-4">
                  {jobs.length === 0
                    ? "Start posting jobs to find great candidates"
                    : "Try adjusting your search or filters"}
                </p>
                {jobs.length === 0 && (
                  <Link href="/jobs/new">
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors">
                      <IconPlus className="h-4 w-4" />
                      Post Your First Job
                    </button>
                  </Link>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
