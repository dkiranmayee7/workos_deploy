"use client";

import { motion } from "motion/react";
import {
  IconUsers,
  IconClock,
  IconEye,
  IconCheck,
  IconX,
  IconTrendingUp,
  IconCalendarEvent,
} from "@tabler/icons-react";

interface ApplicationStatsProps {
  stats: {
    total: number;
    pending: number;
    reviewed: number;
    accepted: number;
    rejected: number;
    withInterview: number;
    avgResponseDays: number;
  };
  onFilterClick: (status: string) => void;
  activeFilter: string;
}

export function ApplicationStats({
  stats,
  onFilterClick,
  activeFilter,
}: ApplicationStatsProps) {
  const conversionRate =
    stats.total > 0
      ? Math.round((stats.accepted / stats.total) * 100)
      : 0;

  const responseRate =
    stats.total > 0
      ? Math.round(
          ((stats.reviewed + stats.accepted + stats.rejected) / stats.total) *
            100
        )
      : 0;

  const statCards = [
    {
      key: "all",
      label: "Total",
      value: stats.total,
      icon: IconUsers,
      color: "text-gray-900",
      bgColor: "bg-gray-100",
      borderColor: "border-gray-200",
      hoverBg: "hover:bg-gray-50",
      activeBg: "bg-[#800020]/5 border-[#800020]",
    },
    {
      key: "PENDING",
      label: "Pending",
      value: stats.pending,
      icon: IconClock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      borderColor: "border-yellow-200",
      hoverBg: "hover:bg-yellow-50",
      activeBg: "bg-yellow-50 border-yellow-400",
    },
    {
      key: "REVIEWED",
      label: "Reviewed",
      value: stats.reviewed,
      icon: IconEye,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      borderColor: "border-blue-200",
      hoverBg: "hover:bg-blue-50",
      activeBg: "bg-blue-50 border-blue-400",
    },
    {
      key: "ACCEPTED",
      label: "Accepted",
      value: stats.accepted,
      icon: IconCheck,
      color: "text-green-600",
      bgColor: "bg-green-100",
      borderColor: "border-green-200",
      hoverBg: "hover:bg-green-50",
      activeBg: "bg-green-50 border-green-400",
    },
    {
      key: "REJECTED",
      label: "Rejected",
      value: stats.rejected,
      icon: IconX,
      color: "text-red-600",
      bgColor: "bg-red-100",
      borderColor: "border-red-200",
      hoverBg: "hover:bg-red-50",
      activeBg: "bg-red-50 border-red-400",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          const isActive = activeFilter === card.key;
          const percentage =
            card.key !== "all" && stats.total > 0
              ? Math.round((card.value / stats.total) * 100)
              : null;

          return (
            <motion.button
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onFilterClick(card.key)}
              className={`relative rounded-xl p-4 border-2 text-left transition-all ${
                isActive
                  ? card.activeBg
                  : `bg-white ${card.borderColor} ${card.hoverBg}`
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div
                  className={`h-9 w-9 ${card.bgColor} rounded-lg flex items-center justify-center`}
                >
                  <Icon className={`h-5 w-5 ${card.color}`} />
                </div>
                {percentage !== null && (
                  <span className="text-xs font-medium text-gray-400">
                    {percentage}%
                  </span>
                )}
              </div>
              <div className={`text-2xl font-bold ${card.color}`}>
                {card.value}
              </div>
              <div className="text-gray-500 text-sm">{card.label}</div>

              {/* Progress bar for non-total cards */}
              {card.key !== "all" && stats.total > 0 && (
                <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ delay: index * 0.05 + 0.3, duration: 0.5 }}
                    className={`h-full ${card.bgColor}`}
                  />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Pipeline visualization & metrics */}
      {stats.total > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Pipeline funnel */}
          <div className="md:col-span-2 rounded-xl border border-gray-200 bg-white p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <IconTrendingUp className="h-4 w-4 text-[#800020]" />
              Application Pipeline
            </h3>
            <div className="flex items-end gap-2 h-24">
              {[
                { label: "Applied", value: stats.total, color: "bg-gray-400" },
                {
                  label: "Reviewed",
                  value: stats.reviewed + stats.accepted + stats.rejected,
                  color: "bg-blue-400",
                },
                {
                  label: "Interviewed",
                  value: stats.withInterview,
                  color: "bg-purple-400",
                },
                {
                  label: "Accepted",
                  value: stats.accepted,
                  color: "bg-green-400",
                },
              ].map((stage, idx) => {
                const heightPercent =
                  stats.total > 0
                    ? Math.max((stage.value / stats.total) * 100, 5)
                    : 5;
                return (
                  <div key={stage.label} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercent}%` }}
                      transition={{ delay: 0.4 + idx * 0.1, duration: 0.5 }}
                      className={`w-full ${stage.color} rounded-t-lg min-h-[8px]`}
                    />
                    <span className="text-xs font-medium text-gray-600">
                      {stage.value}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      {stage.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick metrics */}
          <div className="space-y-3">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-500">Response Rate</span>
                <span
                  className={`text-lg font-bold ${
                    responseRate >= 80
                      ? "text-green-600"
                      : responseRate >= 50
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {responseRate}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${responseRate}%` }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className={`h-full ${
                    responseRate >= 80
                      ? "bg-green-400"
                      : responseRate >= 50
                      ? "bg-yellow-400"
                      : "bg-red-400"
                  }`}
                />
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-500">Conversion Rate</span>
                <span className="text-lg font-bold text-[#800020]">
                  {conversionRate}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${conversionRate}%` }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="h-full bg-[#800020]"
                />
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 flex items-center gap-3">
              <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <IconCalendarEvent className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <div className="text-lg font-bold text-gray-900">
                  {stats.withInterview}
                </div>
                <div className="text-xs text-gray-500">
                  Interviews Scheduled
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
