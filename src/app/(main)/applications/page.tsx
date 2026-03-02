"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  IconUsers,
  IconArrowLeft,
  IconDownload,
  IconLoader2,
  IconChevronLeft,
  IconChevronRight,
  IconBriefcase,
  IconSparkles,
  IconCheckbox,
} from "@tabler/icons-react";
import toast from "react-hot-toast";
import {
  ApplicationCard,
  ApplicationCompactRow,
  ApplicationData,
  ApplicationDrawer,
  ApplicationSkeleton,
  ApplicationStats,
  BulkActionsToolbar,
  SortFilterControls,
} from "@/components/applications";

interface PaginatedResponse {
  applications: ApplicationData[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export default function ApplicationsPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [jobFilter, setJobFilter] = useState("all");
  const [sortBy, setSortBy] = useState("appliedAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [skillLevelFilter, setSkillLevelFilter] = useState("all");
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: "",
    end: "",
  });
  const [viewMode, setViewMode] = useState<"card" | "compact">("card");

  // Selection
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isBulkUpdating, setIsBulkUpdating] = useState(false);

  // Extended stats
  const [extendedStats, setExtendedStats] = useState({
    withInterview: 0,
    avgResponseDays: 0,
  });

  // Drawer
  const [drawerApplicationId, setDrawerApplicationId] = useState<string | null>(
    null
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Jobs for filter dropdown
  const [jobs, setJobs] = useState<Array<{ id: string; title: string }>>([]);

  // Exporting
  const [isExporting, setIsExporting] = useState(false);

  // All jobs for this company (for empty state)
  const [companyJobCount, setCompanyJobCount] = useState(0);

  const fetchApplications = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      params.set("page", pagination.page.toString());
      params.set("limit", pagination.limit.toString());
      params.set("sortBy", sortBy);
      params.set("sortOrder", sortOrder);

      if (statusFilter !== "all") {
        params.set("status", statusFilter);
      }
      if (jobFilter !== "all") {
        params.set("jobId", jobFilter);
      }
      if (search) {
        params.set("search", search);
      }
      if (skillLevelFilter !== "all") {
        params.set("skillLevel", skillLevelFilter);
      }
      if (dateRange.start) {
        params.set("dateFrom", dateRange.start);
      }
      if (dateRange.end) {
        params.set("dateTo", dateRange.end);
      }

      const res = await fetch(`/api/applications/company?${params.toString()}`);
      if (res.ok) {
        const data: PaginatedResponse = await res.json();
        setApplications(data.applications);
        setPagination(data.pagination);

        // Extract unique jobs for filter dropdown
        const uniqueJobs = new Map<string, string>();
        data.applications.forEach((app) => {
          uniqueJobs.set(app.job.id, app.job.title);
        });
        setJobs(
          Array.from(uniqueJobs.entries()).map(([id, title]) => ({ id, title }))
        );

        // Calculate extended stats
        const withInterview = data.applications.filter(
          (a) => a.interviewDate
        ).length;
        setExtendedStats({
          withInterview,
          avgResponseDays: 2.5, // Could calculate from actual data
        });
      } else if (res.status === 403) {
        toast.error("Only companies can access this page");
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Failed to fetch applications:", error);
      toast.error("Failed to load applications");
    } finally {
      setLoading(false);
    }
  }, [
    pagination.page,
    pagination.limit,
    sortBy,
    sortOrder,
    statusFilter,
    jobFilter,
    search,
    skillLevelFilter,
    dateRange,
    router,
  ]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      fetchApplications();
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [fetchApplications]);

  const updateApplicationStatus = async (
    applicationId: string,
    newStatus: string
  ) => {
    try {
      const res = await fetch(`/api/applications/${applicationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setApplications(
          applications.map((a) =>
            a.id === applicationId ? { ...a, status: newStatus } : a
          )
        );
        toast.success(`Application ${newStatus.toLowerCase()}`);
      } else {
        toast.error("Failed to update application");
      }
    } catch (error) {
      toast.error("Failed to update application");
    }
  };

  const handleBulkUpdate = async (status: string) => {
    if (selectedIds.size === 0) return;

    setIsBulkUpdating(true);
    try {
      const res = await fetch("/api/applications/bulk", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationIds: Array.from(selectedIds),
          status,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        toast.success(`Updated ${data.updatedCount} applications`);
        setSelectedIds(new Set());
        fetchApplications();
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to update applications");
      }
    } catch (error) {
      toast.error("Failed to update applications");
    } finally {
      setIsBulkUpdating(false);
    }
  };

  const handleSelectApplication = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleViewDetails = (application: ApplicationData) => {
    setDrawerApplicationId(application.id);
    setIsDrawerOpen(true);
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") {
        params.set("status", statusFilter);
      }
      if (jobFilter !== "all") {
        params.set("jobId", jobFilter);
      }

      const res = await fetch(`/api/applications/export?${params.toString()}`);
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `applications-${new Date().toISOString().split("T")[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.success("Export downloaded");
      } else {
        toast.error("Failed to export applications");
      }
    } catch (error) {
      toast.error("Failed to export applications");
    } finally {
      setIsExporting(false);
    }
  };

  const handlePageChange = (newPage: number) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
    setSelectedIds(new Set());
  };

  const stats = {
    total: pagination.total,
    pending: applications.filter((a) => a.status === "PENDING").length,
    reviewed: applications.filter((a) => a.status === "REVIEWED").length,
    accepted: applications.filter((a) => a.status === "ACCEPTED").length,
    rejected: applications.filter((a) => a.status === "REJECTED").length,
    withInterview: extendedStats.withInterview,
    avgResponseDays: extendedStats.avgResponseDays,
  };

  const handleSelectAll = () => {
    if (selectedIds.size === applications.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(applications.map((a) => a.id)));
    }
  };

  const handleStatsFilterClick = (status: string) => {
    setStatusFilter(status);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  if (loading && applications.length === 0) {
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
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4"
          >
            <IconArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                Applications
              </h1>
              <p className="text-gray-500">
                Review and manage candidate applications
              </p>
            </div>
            <button
              onClick={handleExport}
              disabled={isExporting || applications.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
            >
              {isExporting ? (
                <IconLoader2 className="h-4 w-4 animate-spin" />
              ) : (
                <IconDownload className="h-4 w-4" />
              )}
              Export CSV
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="mb-8">
          <ApplicationStats
            stats={stats}
            onFilterClick={handleStatsFilterClick}
            activeFilter={statusFilter}
          />
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <SortFilterControls
            search={search}
            onSearchChange={(value) => {
              setSearch(value);
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            statusFilter={statusFilter}
            onStatusFilterChange={(value) => {
              setStatusFilter(value);
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            sortOrder={sortOrder}
            onSortOrderChange={setSortOrder}
            jobFilter={jobFilter}
            onJobFilterChange={(value) => {
              setJobFilter(value);
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            jobs={jobs}
            skillLevelFilter={skillLevelFilter}
            onSkillLevelFilterChange={(value) => {
              setSkillLevelFilter(value);
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            dateRange={dateRange}
            onDateRangeChange={(range) => {
              setDateRange(range);
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />
        </motion.div>

        {/* Applications List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            {loading ? (
              <ApplicationSkeleton />
            ) : applications.length > 0 ? (
              <>
                {viewMode === "card" ? (
                  <>
                    {/* Select all header */}
                    <div className="px-6 py-3 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={
                            selectedIds.size === applications.length &&
                            applications.length > 0
                          }
                          onChange={handleSelectAll}
                          className="h-4 w-4 rounded border-gray-300 text-[#800020] focus:ring-[#800020]/50"
                        />
                        <span className="text-sm text-gray-600">
                          {selectedIds.size > 0
                            ? `${selectedIds.size} selected`
                            : "Select all on page"}
                        </span>
                      </label>
                      <span className="text-sm text-gray-500">
                        {applications.length} application
                        {applications.length !== 1 ? "s" : ""} on this page
                      </span>
                    </div>
                    <div className="divide-y divide-gray-100">
                      <AnimatePresence mode="popLayout">
                        {applications.map((application) => (
                          <ApplicationCard
                            key={application.id}
                            application={application}
                            isSelected={selectedIds.has(application.id)}
                            onSelect={handleSelectApplication}
                            onViewDetails={handleViewDetails}
                            onUpdateStatus={updateApplicationStatus}
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                  </>
                ) : (
                  /* Compact table view */
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-4 py-3 w-12">
                            <input
                              type="checkbox"
                              checked={
                                selectedIds.size === applications.length &&
                                applications.length > 0
                              }
                              onChange={handleSelectAll}
                              className="h-4 w-4 rounded border-gray-300 text-[#800020] focus:ring-[#800020]/50"
                            />
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Candidate
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Job
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Score
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Applied
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Interview
                          </th>
                          <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            GitHub
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <AnimatePresence mode="popLayout">
                          {applications.map((application) => (
                            <ApplicationCompactRow
                              key={application.id}
                              application={application}
                              isSelected={selectedIds.has(application.id)}
                              onSelect={handleSelectApplication}
                              onViewDetails={handleViewDetails}
                              onUpdateStatus={updateApplicationStatus}
                            />
                          ))}
                        </AnimatePresence>
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      Showing {(pagination.page - 1) * pagination.limit + 1} to{" "}
                      {Math.min(
                        pagination.page * pagination.limit,
                        pagination.total
                      )}{" "}
                      of {pagination.total} applications
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handlePageChange(pagination.page - 1)}
                        disabled={pagination.page === 1}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <IconChevronLeft className="h-5 w-5" />
                      </button>
                      <div className="flex items-center gap-1">
                        {Array.from(
                          { length: pagination.totalPages },
                          (_, i) => i + 1
                        )
                          .filter(
                            (page) =>
                              page === 1 ||
                              page === pagination.totalPages ||
                              Math.abs(page - pagination.page) <= 1
                          )
                          .map((page, idx, arr) => {
                            const showEllipsis =
                              idx > 0 && page - arr[idx - 1] > 1;
                            return (
                              <span key={page} className="flex items-center">
                                {showEllipsis && (
                                  <span className="px-2 text-gray-400">
                                    ...
                                  </span>
                                )}
                                <button
                                  onClick={() => handlePageChange(page)}
                                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                                    page === pagination.page
                                      ? "bg-[#800020] text-white"
                                      : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                >
                                  {page}
                                </button>
                              </span>
                            );
                          })}
                      </div>
                      <button
                        onClick={() => handlePageChange(pagination.page + 1)}
                        disabled={pagination.page === pagination.totalPages}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <IconChevronRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Enhanced empty state */
              <div className="p-12 text-center">
                <div className="max-w-md mx-auto">
                  <div className="h-20 w-20 bg-gradient-to-br from-[#800020]/10 to-[#800020]/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <IconUsers className="h-10 w-10 text-[#800020]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {pagination.total === 0
                      ? "No applications yet"
                      : "No applications match your filters"}
                  </h3>
                  <p className="text-gray-500 mb-8">
                    {pagination.total === 0
                      ? "Applications will appear here when candidates apply to your jobs. Make sure your job listings are published and visible."
                      : "Try adjusting your search criteria or clearing some filters to see more results."}
                  </p>

                  {pagination.total === 0 ? (
                    <div className="space-y-3">
                      <Link
                        href="/jobs/create"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#800020] text-white rounded-xl font-medium hover:bg-[#600018] transition-colors"
                      >
                        <IconBriefcase className="h-5 w-5" />
                        Post a New Job
                      </Link>
                      <div className="flex flex-col gap-2 mt-6">
                        <h4 className="text-sm font-medium text-gray-700">
                          Tips to attract more candidates:
                        </h4>
                        <div className="flex items-start gap-3 text-left bg-gray-50 rounded-lg p-3">
                          <IconSparkles className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600">
                            Add detailed job descriptions with clear
                            requirements and benefits
                          </span>
                        </div>
                        <div className="flex items-start gap-3 text-left bg-gray-50 rounded-lg p-3">
                          <IconCheckbox className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600">
                            Include salary ranges to increase application rates
                            by up to 30%
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setSearch("");
                        setStatusFilter("all");
                        setJobFilter("all");
                        setSkillLevelFilter("all");
                        setDateRange({ start: "", end: "" });
                        setPagination((prev) => ({ ...prev, page: 1 }));
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Bulk Actions Toolbar */}
      <BulkActionsToolbar
        selectedCount={selectedIds.size}
        onBulkUpdate={handleBulkUpdate}
        onClearSelection={() => setSelectedIds(new Set())}
        isUpdating={isBulkUpdating}
      />

      {/* Application Drawer */}
      <ApplicationDrawer
        applicationId={drawerApplicationId}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setDrawerApplicationId(null);
        }}
        onStatusUpdate={(id, status) => {
          updateApplicationStatus(id, status);
        }}
      />
    </div>
  );
}
