"use client";

import { motion } from "motion/react";

export function ApplicationSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="divide-y divide-gray-100">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="p-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 bg-gray-200 rounded-full" />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-5 w-32 bg-gray-200 rounded" />
                  <div className="h-5 w-20 bg-gray-200 rounded" />
                </div>
                <div className="flex items-center gap-4 mb-2">
                  <div className="h-4 w-48 bg-gray-100 rounded" />
                  <div className="h-4 w-24 bg-gray-100 rounded" />
                </div>
                <div className="h-4 w-40 bg-gray-100 rounded" />
              </div>
              <div className="flex gap-2">
                <div className="h-9 w-9 bg-gray-200 rounded-lg" />
                <div className="h-9 w-9 bg-gray-200 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DrawerSkeleton() {
  return (
    <div className="animate-pulse p-6 space-y-6">
      {/* Profile section */}
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 bg-gray-200 rounded-full" />
        <div className="space-y-2">
          <div className="h-6 w-40 bg-gray-200 rounded" />
          <div className="h-4 w-32 bg-gray-100 rounded" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-gray-100 rounded-lg" />
        ))}
      </div>

      {/* Content sections */}
      <div className="space-y-4">
        <div className="h-6 w-32 bg-gray-200 rounded" />
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-gray-100 rounded-lg" />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="h-6 w-24 bg-gray-200 rounded" />
        <div className="h-32 bg-gray-100 rounded-lg" />
      </div>
    </div>
  );
}
