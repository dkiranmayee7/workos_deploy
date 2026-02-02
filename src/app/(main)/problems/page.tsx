"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  IconSearch,
  IconFilter,
  IconCheck,
  IconCode,
  IconTrophy,
  IconFlame,
  IconTarget,
  IconArrowRight,
  IconSparkles,
  IconBookmark,
  IconBookmarkFilled,
  IconSortAscending,
  IconSortDescending,
  IconX,
  IconBrain,
  IconRefresh,
} from "@tabler/icons-react";

interface Problem {
  id: string;
  title: string;
  slug: string;
  difficulty: string;
  tags: string[];
  acceptanceRate: number;
  submissions: number;
  solved: boolean;
}

type SortField = "title" | "difficulty" | "acceptanceRate";
type SortDirection = "asc" | "desc";

export default function ProblemsPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<"all" | "solved" | "unsolved">("all");
  const [sortField, setSortField] = useState<SortField>("title");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProblems();
    const saved = localStorage.getItem("bookmarkedProblems");
    if (saved) {
      setBookmarkedIds(new Set(JSON.parse(saved)));
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
        searchInput?.focus();
      }
      if (e.key === "Escape") {
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
        searchInput?.blur();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const fetchProblems = async () => {
    try {
      const res = await fetch("/api/problems");
      const data = await res.json();
      setProblems(data);
    } catch (error) {
      console.error("Failed to fetch problems:", error);
    } finally {
      setLoading(false);
    }
  };

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    problems.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }, [problems]);

  const filteredProblems = useMemo(() => {
    let filtered = [...problems];

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchLower) ||
          p.tags.some((t) => t.toLowerCase().includes(searchLower))
      );
    }

    if (difficultyFilter) {
      filtered = filtered.filter((p) => p.difficulty === difficultyFilter);
    }

    if (selectedTags.length > 0) {
      filtered = filtered.filter((p) =>
        selectedTags.every((tag) => p.tags.includes(tag))
      );
    }

    if (statusFilter === "solved") {
      filtered = filtered.filter((p) => p.solved);
    } else if (statusFilter === "unsolved") {
      filtered = filtered.filter((p) => !p.solved);
    }

    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case "title":
          comparison = a.title.localeCompare(b.title);
          break;
        case "difficulty":
          const diffOrder = { EASY: 1, MEDIUM: 2, HARD: 3 };
          comparison = (diffOrder[a.difficulty as keyof typeof diffOrder] || 0) -
            (diffOrder[b.difficulty as keyof typeof diffOrder] || 0);
          break;
        case "acceptanceRate":
          comparison = a.acceptanceRate - b.acceptanceRate;
          break;
      }
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return filtered;
  }, [problems, search, difficultyFilter, selectedTags, statusFilter, sortField, sortDirection]);

  const stats = useMemo(() => ({
    total: problems.length,
    solved: problems.filter((p) => p.solved).length,
    easy: problems.filter((p) => p.difficulty === "EASY").length,
    easySolved: problems.filter((p) => p.difficulty === "EASY" && p.solved).length,
    medium: problems.filter((p) => p.difficulty === "MEDIUM").length,
    mediumSolved: problems.filter((p) => p.difficulty === "MEDIUM" && p.solved).length,
    hard: problems.filter((p) => p.difficulty === "HARD").length,
    hardSolved: problems.filter((p) => p.difficulty === "HARD" && p.solved).length,
  }), [problems]);

  const toggleBookmark = (id: string) => {
    const newBookmarks = new Set(bookmarkedIds);
    if (newBookmarks.has(id)) {
      newBookmarks.delete(id);
    } else {
      newBookmarks.add(id);
    }
    setBookmarkedIds(newBookmarks);
    localStorage.setItem("bookmarkedProblems", JSON.stringify(Array.from(newBookmarks)));
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setDifficultyFilter(null);
    setSelectedTags([]);
    setStatusFilter("all");
  };

  const hasActiveFilters = search || difficultyFilter || selectedTags.length > 0 || statusFilter !== "all";

  const getRandomProblem = () => {
    const unsolved = problems.filter((p) => !p.solved);
    if (unsolved.length > 0) {
      const random = unsolved[Math.floor(Math.random() * unsolved.length)];
      window.location.href = `/problems/${random.id}`;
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
              <h1 className="text-3xl font-bold text-white mb-2">Problems</h1>
              <p className="text-neutral-400">
                Master algorithms and data structures with {stats.total} challenges
              </p>
            </div>
            <button
              onClick={getRandomProblem}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors"
            >
              <IconSparkles className="h-5 w-5" />
              Pick Random
            </button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
            <div className="text-2xl font-bold text-white">
              {stats.solved}<span className="text-lg text-neutral-500">/{stats.total}</span>
            </div>
            <div className="text-neutral-400 text-sm">Total Solved</div>
            <div className="mt-3 w-full bg-white/10 rounded-full h-1.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: stats.total > 0 ? `${(stats.solved / stats.total) * 100}%` : "0%" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-full bg-white rounded-full"
              />
            </div>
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
            <div className="text-2xl font-bold text-white">
              {stats.easySolved}<span className="text-lg text-neutral-500">/{stats.easy}</span>
            </div>
            <div className="text-neutral-400 text-sm">Easy</div>
            <div className="mt-3 w-full bg-white/10 rounded-full h-1.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: stats.easy > 0 ? `${(stats.easySolved / stats.easy) * 100}%` : "0%" }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="h-full bg-emerald-500 rounded-full"
              />
            </div>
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
            <div className="text-2xl font-bold text-white">
              {stats.mediumSolved}<span className="text-lg text-neutral-500">/{stats.medium}</span>
            </div>
            <div className="text-neutral-400 text-sm">Medium</div>
            <div className="mt-3 w-full bg-white/10 rounded-full h-1.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: stats.medium > 0 ? `${(stats.mediumSolved / stats.medium) * 100}%` : "0%" }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="h-full bg-amber-500 rounded-full"
              />
            </div>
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
            <div className="text-2xl font-bold text-white">
              {stats.hardSolved}<span className="text-lg text-neutral-500">/{stats.hard}</span>
            </div>
            <div className="text-neutral-400 text-sm">Hard</div>
            <div className="mt-3 w-full bg-white/10 rounded-full h-1.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: stats.hard > 0 ? `${(stats.hardSolved / stats.hard) * 100}%` : "0%" }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="h-full bg-red-500 rounded-full"
              />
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
            <div className="p-4 flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
                <input
                  type="text"
                  placeholder="Search by title or tag..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-all"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setDifficultyFilter(null)}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    difficultyFilter === null
                      ? "bg-white text-black"
                      : "bg-white/10 text-neutral-400 hover:bg-white/20"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setDifficultyFilter(difficultyFilter === "EASY" ? null : "EASY")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    difficultyFilter === "EASY"
                      ? "bg-emerald-500 text-white"
                      : "bg-white/10 text-neutral-400 hover:bg-emerald-500/20 hover:text-emerald-400"
                  }`}
                >
                  Easy
                </button>
                <button
                  onClick={() => setDifficultyFilter(difficultyFilter === "MEDIUM" ? null : "MEDIUM")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    difficultyFilter === "MEDIUM"
                      ? "bg-amber-500 text-white"
                      : "bg-white/10 text-neutral-400 hover:bg-amber-500/20 hover:text-amber-400"
                  }`}
                >
                  Medium
                </button>
                <button
                  onClick={() => setDifficultyFilter(difficultyFilter === "HARD" ? null : "HARD")}
                  className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    difficultyFilter === "HARD"
                      ? "bg-red-500 text-white"
                      : "bg-white/10 text-neutral-400 hover:bg-red-500/20 hover:text-red-400"
                  }`}
                >
                  Hard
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
                  Filters
                </button>
              </div>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 border-t border-white/10 bg-white/5">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div>
                        <label className="text-sm font-medium text-neutral-400 mb-2 block">Status</label>
                        <div className="flex gap-2">
                          {["all", "solved", "unsolved"].map((status) => (
                            <button
                              key={status}
                              onClick={() => setStatusFilter(status as any)}
                              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                                statusFilter === status
                                  ? "bg-white text-black"
                                  : "bg-white/10 text-neutral-400 border border-white/10 hover:bg-white/20"
                              }`}
                            >
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-neutral-400 mb-2 block">Sort By</label>
                        <div className="flex gap-2">
                          <select
                            value={sortField}
                            onChange={(e) => setSortField(e.target.value as SortField)}
                            className="px-3 py-1.5 rounded-md text-sm font-medium bg-white/10 text-white border border-white/10 focus:outline-none focus:border-white/30"
                          >
                            <option value="title">Title</option>
                            <option value="difficulty">Difficulty</option>
                            <option value="acceptanceRate">Acceptance</option>
                          </select>
                          <button
                            onClick={() => setSortDirection(sortDirection === "asc" ? "desc" : "asc")}
                            className="px-3 py-1.5 rounded-md bg-white/10 text-neutral-400 border border-white/10 hover:bg-white/20"
                          >
                            {sortDirection === "asc" ? (
                              <IconSortAscending className="h-4 w-4" />
                            ) : (
                              <IconSortDescending className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {hasActiveFilters && (
                        <div className="md:ml-auto">
                          <label className="text-sm font-medium text-transparent mb-2 block">Clear</label>
                          <button
                            onClick={clearFilters}
                            className="px-3 py-1.5 rounded-md text-sm font-medium bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 flex items-center gap-1"
                          >
                            <IconX className="h-4 w-4" />
                            Clear All
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="mt-4">
                      <label className="text-sm font-medium text-neutral-400 mb-2 block">Tags</label>
                      <div className="flex flex-wrap gap-2">
                        {allTags.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                              selectedTags.includes(tag)
                                ? "bg-white text-black"
                                : "bg-white/10 text-neutral-400 border border-white/10 hover:bg-white/20"
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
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
            Showing <span className="font-medium text-white">{filteredProblems.length}</span> of{" "}
            <span className="font-medium text-white">{problems.length}</span> problems
          </p>
          <button
            onClick={fetchProblems}
            className="text-sm text-neutral-500 hover:text-white flex items-center gap-1"
          >
            <IconRefresh className="h-4 w-4" />
            Refresh
          </button>
        </motion.div>

        {/* Problems List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-white/5 border-b border-white/10 text-xs font-medium text-neutral-500 uppercase tracking-wider">
              <div className="col-span-1">Status</div>
              <div className="col-span-6">Problem</div>
              <div className="col-span-2">Difficulty</div>
              <div className="col-span-2">Acceptance</div>
              <div className="col-span-1"></div>
            </div>

            {/* Problems */}
            <div className="divide-y divide-white/5">
              {filteredProblems.map((problem, index) => {
                const isBookmarked = bookmarkedIds.has(problem.id);

                return (
                  <motion.div
                    key={problem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.03, 0.5) }}
                    className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-white/5 transition-colors group"
                  >
                    <div className="col-span-1">
                      {problem.solved ? (
                        <div className="h-6 w-6 bg-emerald-500 rounded-full flex items-center justify-center">
                          <IconCheck className="h-4 w-4 text-white" />
                        </div>
                      ) : (
                        <div className="h-6 w-6 border-2 border-neutral-600 rounded-full group-hover:border-neutral-500 transition-colors"></div>
                      )}
                    </div>

                    <div className="col-span-6">
                      <Link
                        href={`/problems/${problem.id}`}
                        className="text-white font-medium hover:text-neutral-300 transition-colors flex items-center gap-2"
                      >
                        {problem.title}
                        <IconArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                      <div className="flex gap-1.5 mt-1.5 flex-wrap">
                        {problem.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleTag(tag);
                            }}
                            className="px-2 py-0.5 bg-white/10 text-neutral-400 text-xs rounded-md cursor-pointer hover:bg-white/20 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                        {problem.tags.length > 3 && (
                          <span className="px-2 py-0.5 text-neutral-500 text-xs">
                            +{problem.tags.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-span-2">
                      <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-medium border ${getDifficultyStyles(problem.difficulty)}`}>
                        {problem.difficulty.charAt(0) + problem.difficulty.slice(1).toLowerCase()}
                      </span>
                    </div>

                    <div className="col-span-2">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-white/10 rounded-full h-1.5">
                          <div
                            className="h-full bg-white/50 rounded-full"
                            style={{ width: `${problem.acceptanceRate}%` }}
                          />
                        </div>
                        <span className="text-sm text-neutral-400 font-medium">
                          {problem.acceptanceRate}%
                        </span>
                      </div>
                    </div>

                    <div className="col-span-1 flex justify-end">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleBookmark(problem.id);
                        }}
                        className={`p-1.5 rounded-lg transition-all ${
                          isBookmarked
                            ? "text-amber-400 bg-amber-400/20"
                            : "text-neutral-600 hover:text-neutral-400 hover:bg-white/10"
                        }`}
                      >
                        {isBookmarked ? (
                          <IconBookmarkFilled className="h-5 w-5" />
                        ) : (
                          <IconBookmark className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Empty State */}
            {filteredProblems.length === 0 && (
              <div className="px-6 py-16 text-center">
                <div className="h-16 w-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconBrain className="h-8 w-8 text-neutral-500" />
                </div>
                <h3 className="text-lg font-medium text-white mb-1">No problems found</h3>
                <p className="text-neutral-500 mb-4">Try adjusting your filters or search terms</p>
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors"
                >
                  <IconRefresh className="h-4 w-4" />
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Keyboard Shortcuts Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-neutral-600">
            Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-neutral-400 font-mono">/</kbd> to focus search
          </p>
        </motion.div>
      </div>
    </div>
  );
}
