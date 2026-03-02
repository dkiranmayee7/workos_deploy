"use client";

import { useState } from "react";
import {
  IconSearch,
  IconSortAscending,
  IconSortDescending,
  IconChevronDown,
  IconFilter,
  IconX,
  IconCalendar,
  IconLayoutList,
  IconLayoutGrid,
} from "@tabler/icons-react";

interface SortFilterControlsProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  sortOrder: "asc" | "desc";
  onSortOrderChange: (value: "asc" | "desc") => void;
  jobFilter: string;
  onJobFilterChange: (value: string) => void;
  jobs: Array<{ id: string; title: string }>;
  skillLevelFilter?: string;
  onSkillLevelFilterChange?: (value: string) => void;
  dateRange?: { start: string; end: string };
  onDateRangeChange?: (range: { start: string; end: string }) => void;
  viewMode?: "card" | "compact";
  onViewModeChange?: (mode: "card" | "compact") => void;
}

export function SortFilterControls({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  jobFilter,
  onJobFilterChange,
  jobs,
  skillLevelFilter = "all",
  onSkillLevelFilterChange,
  dateRange,
  onDateRangeChange,
  viewMode = "card",
  onViewModeChange,
}: SortFilterControlsProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const statusOptions = [
    { value: "all", label: "All", color: "bg-[#800020] text-white" },
    { value: "PENDING", label: "Pending", color: "bg-yellow-500 text-white" },
    { value: "REVIEWED", label: "Reviewed", color: "bg-blue-500 text-white" },
    { value: "ACCEPTED", label: "Accepted", color: "bg-green-500 text-white" },
    { value: "REJECTED", label: "Rejected", color: "bg-red-500 text-white" },
  ];

  const sortOptions = [
    { value: "appliedAt", label: "Applied Date" },
    { value: "status", label: "Status" },
    { value: "username", label: "Name" },
    { value: "interviewDate", label: "Interview Date" },
    { value: "assessmentScore", label: "Assessment Score" },
  ];

  const skillLevelOptions = [
    { value: "all", label: "All Levels" },
    { value: "BEGINNER", label: "Beginner" },
    { value: "INTERMEDIATE", label: "Intermediate" },
    { value: "ADVANCED", label: "Advanced" },
    { value: "EXPERT", label: "Expert" },
  ];

  const hasActiveFilters =
    statusFilter !== "all" ||
    jobFilter !== "all" ||
    search !== "" ||
    skillLevelFilter !== "all" ||
    (dateRange && (dateRange.start || dateRange.end));

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-4 space-y-4">
      {/* Primary row */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by candidate name, email, or job title..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20 transition-all"
          />
          {search && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 rounded transition-colors"
            >
              <IconX className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Status filters */}
        <div className="flex gap-2 flex-wrap">
          {statusOptions.map((status) => (
            <button
              key={status.value}
              onClick={() => onStatusFilterChange(status.value)}
              className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                statusFilter === status.value
                  ? status.color
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {status.label}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced controls toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            <IconFilter className="h-4 w-4" />
            Advanced Filters
            <IconChevronDown
              className={`h-4 w-4 transition-transform ${
                showAdvanced ? "rotate-180" : ""
              }`}
            />
          </button>

          {hasActiveFilters && (
            <button
              onClick={() => {
                onSearchChange("");
                onStatusFilterChange("all");
                onJobFilterChange("all");
                onSkillLevelFilterChange?.("all");
                onDateRangeChange?.({ start: "", end: "" });
              }}
              className="text-sm text-[#800020] hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* View mode toggle */}
        {onViewModeChange && (
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => onViewModeChange("card")}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === "card"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              title="Card view"
            >
              <IconLayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => onViewModeChange("compact")}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === "compact"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              title="Compact view"
            >
              <IconLayoutList className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Advanced filters */}
      {showAdvanced && (
        <div className="space-y-4 pt-2 border-t border-gray-100">
          {/* First row */}
          <div className="flex flex-col md:flex-row gap-4">
            {/* Job filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Filter by Job
              </label>
              <select
                value={jobFilter}
                onChange={(e) => onJobFilterChange(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20"
              >
                <option value="all">All Jobs</option>
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Skill level filter */}
            {onSkillLevelFilterChange && (
              <div className="w-full md:w-48">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Skill Level
                </label>
                <select
                  value={skillLevelFilter}
                  onChange={(e) => onSkillLevelFilterChange(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20"
                >
                  {skillLevelOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Sort by */}
            <div className="w-full md:w-48">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sort by
              </label>
              <select
                value={sortBy}
                onChange={(e) => onSortByChange(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort order */}
            <div className="w-full md:w-auto flex items-end">
              <button
                onClick={() =>
                  onSortOrderChange(sortOrder === "asc" ? "desc" : "asc")
                }
                className="p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                title={sortOrder === "asc" ? "Ascending" : "Descending"}
              >
                {sortOrder === "asc" ? (
                  <IconSortAscending className="h-5 w-5" />
                ) : (
                  <IconSortDescending className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Second row - Date range */}
          {onDateRangeChange && (
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Applied After
                </label>
                <div className="relative">
                  <IconCalendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="date"
                    value={dateRange?.start || ""}
                    onChange={(e) =>
                      onDateRangeChange({
                        start: e.target.value,
                        end: dateRange?.end || "",
                      })
                    }
                    className="w-full pl-10 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20"
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Applied Before
                </label>
                <div className="relative">
                  <IconCalendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="date"
                    value={dateRange?.end || ""}
                    onChange={(e) =>
                      onDateRangeChange({
                        start: dateRange?.start || "",
                        end: e.target.value,
                      })
                    }
                    className="w-full pl-10 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-[#800020]/20"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
