"use client";

import { motion, AnimatePresence } from "motion/react";
import {
  IconCheck,
  IconX,
  IconStar,
  IconLoader2,
  IconSquareX,
} from "@tabler/icons-react";

interface BulkActionsToolbarProps {
  selectedCount: number;
  onBulkUpdate: (status: string) => void;
  onClearSelection: () => void;
  isUpdating: boolean;
}

export function BulkActionsToolbar({
  selectedCount,
  onBulkUpdate,
  onClearSelection,
  isUpdating,
}: BulkActionsToolbarProps) {
  return (
    <AnimatePresence>
      {selectedCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
        >
          <div className="bg-gray-900 text-white rounded-xl shadow-xl px-4 py-3 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="bg-[#800020] text-white h-6 w-6 rounded-full flex items-center justify-center text-sm font-medium">
                {selectedCount}
              </span>
              <span className="text-sm text-gray-300">
                application{selectedCount > 1 ? "s" : ""} selected
              </span>
            </div>

            <div className="h-6 w-px bg-gray-700" />

            <div className="flex items-center gap-2">
              <button
                onClick={() => onBulkUpdate("REVIEWED")}
                disabled={isUpdating}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {isUpdating ? (
                  <IconLoader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <IconStar className="h-4 w-4" />
                )}
                Review
              </button>
              <button
                onClick={() => onBulkUpdate("ACCEPTED")}
                disabled={isUpdating}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {isUpdating ? (
                  <IconLoader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <IconCheck className="h-4 w-4" />
                )}
                Accept
              </button>
              <button
                onClick={() => onBulkUpdate("REJECTED")}
                disabled={isUpdating}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {isUpdating ? (
                  <IconLoader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <IconX className="h-4 w-4" />
                )}
                Reject
              </button>
            </div>

            <div className="h-6 w-px bg-gray-700" />

            <button
              onClick={onClearSelection}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg text-sm transition-colors"
            >
              <IconSquareX className="h-4 w-4" />
              Clear
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
