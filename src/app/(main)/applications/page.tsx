"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  IconUsers,
  IconArrowLeft,
  IconSearch,
  IconFilter,
  IconUser,
  IconBriefcase,
  IconClock,
  IconMail,
  IconBrandGithub,
  IconStar,
  IconCheck,
  IconX,
  IconEye,
  IconChevronDown,
} from "@tabler/icons-react";
import toast from "react-hot-toast";

interface Application {
  id: string;
  status: string;
  appliedAt: string;
  coverLetter?: string | null;
  user: {
    id: string;
    username: string;
    email: string;
    skillLevel?: string | null;
    githubUsername?: string | null;
  };
  job: {
    id: string;
    title: string;
  };
}

export default function ApplicationsPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await fetch("/api/applications/company");
      if (res.ok) {
        const data = await res.json();
        setApplications(Array.isArray(data) ? data : []);
      } else if (res.status === 403) {
        toast.error("Only companies can access this page");
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Failed to fetch applications:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateApplicationStatus = async (applicationId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/applications/${applicationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setApplications(applications.map((a) =>
          a.id === applicationId ? { ...a, status: newStatus } : a
        ));
        toast.success(`Application ${newStatus.toLowerCase()}`);
      } else {
        toast.error("Failed to update application");
      }
    } catch (error) {
      toast.error("Failed to update application");
    }
  };

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.user.username.toLowerCase().includes(search.toLowerCase()) ||
      app.user.email.toLowerCase().includes(search.toLowerCase()) ||
      app.job.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === "PENDING").length,
    reviewed: applications.filter((a) => a.status === "REVIEWED").length,
    accepted: applications.filter((a) => a.status === "ACCEPTED").length,
    rejected: applications.filter((a) => a.status === "REJECTED").length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";
      case "REVIEWED":
        return "bg-blue-100 text-blue-700";
      case "ACCEPTED":
        return "bg-green-100 text-green-700";
      case "REJECTED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getSkillLevelColor = (level?: string | null) => {
    switch (level) {
      case "BEGINNER":
        return "bg-green-100 text-green-700";
      case "INTERMEDIATE":
        return "bg-blue-100 text-blue-700";
      case "ADVANCED":
        return "bg-purple-100 text-purple-700";
      case "EXPERT":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-gray-100 text-gray-600";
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
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Applications</h1>
            <p className="text-gray-500">Review and manage candidate applications</p>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-gray-500 text-sm">Total</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            <div className="text-gray-500 text-sm">Pending</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="text-2xl font-bold text-blue-600">{stats.reviewed}</div>
            <div className="text-gray-500 text-sm">Reviewed</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="text-2xl font-bold text-green-600">{stats.accepted}</div>
            <div className="text-gray-500 text-sm">Accepted</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-xl p-4 border border-gray-200 bg-white shadow-sm"
          >
            <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
            <div className="text-gray-500 text-sm">Rejected</div>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by candidate name, email, or job title..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20 transition-all"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {["all", "PENDING", "REVIEWED", "ACCEPTED", "REJECTED"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                      statusFilter === status
                        ? status === "all"
                          ? "bg-[#800020] text-white"
                          : status === "PENDING"
                          ? "bg-yellow-500 text-white"
                          : status === "REVIEWED"
                          ? "bg-blue-500 text-white"
                          : status === "ACCEPTED"
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {status === "all" ? "All" : status.charAt(0) + status.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Applications List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            {filteredApplications.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {filteredApplications.map((application) => (
                  <div key={application.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <IconUser className="h-6 w-6 text-gray-500" />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-semibold text-gray-900">{application.user.username}</h3>
                            <span className={`text-xs px-2 py-0.5 rounded font-medium ${getStatusColor(application.status)}`}>
                              {application.status}
                            </span>
                            {application.user.skillLevel && (
                              <span className={`text-xs px-2 py-0.5 rounded font-medium ${getSkillLevelColor(application.user.skillLevel)}`}>
                                {application.user.skillLevel}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-2">
                            <span className="flex items-center gap-1">
                              <IconMail className="h-4 w-4" />
                              {application.user.email}
                            </span>
                            {application.user.githubUsername && (
                              <a
                                href={`https://github.com/${application.user.githubUsername}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-gray-700 hover:text-[#800020] transition-colors"
                              >
                                <IconBrandGithub className="h-4 w-4" />
                                {application.user.githubUsername}
                              </a>
                            )}
                            <span className="flex items-center gap-1">
                              <IconClock className="h-4 w-4" />
                              Applied {new Date(application.appliedAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <IconBriefcase className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600">Applied for:</span>
                            <Link href={`/jobs/${application.job.id}`} className="text-[#800020] hover:underline font-medium">
                              {application.job.title}
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link href={`/profile/${application.user.username}`}>
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Profile">
                            <IconEye className="h-5 w-5" />
                          </button>
                        </Link>
                        {application.status === "PENDING" && (
                          <>
                            <button
                              onClick={() => updateApplicationStatus(application.id, "REVIEWED")}
                              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Mark as Reviewed"
                            >
                              <IconStar className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => updateApplicationStatus(application.id, "ACCEPTED")}
                              className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Accept"
                            >
                              <IconCheck className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => updateApplicationStatus(application.id, "REJECTED")}
                              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Reject"
                            >
                              <IconX className="h-5 w-5" />
                            </button>
                          </>
                        )}
                        {application.status === "REVIEWED" && (
                          <>
                            <button
                              onClick={() => updateApplicationStatus(application.id, "ACCEPTED")}
                              className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Accept"
                            >
                              <IconCheck className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => updateApplicationStatus(application.id, "REJECTED")}
                              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Reject"
                            >
                              <IconX className="h-5 w-5" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconUsers className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">
                  {applications.length === 0 ? "No applications yet" : "No applications match your filters"}
                </h3>
                <p className="text-gray-500">
                  {applications.length === 0
                    ? "Applications will appear here when candidates apply to your jobs"
                    : "Try adjusting your search or filters"}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
