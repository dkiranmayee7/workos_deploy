"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  IconCalendar,
  IconClock,
  IconX,
  IconLoader2,
  IconCheck,
  IconTrash,
} from "@tabler/icons-react";
import toast from "react-hot-toast";

interface InterviewSchedulerProps {
  applicationId: string;
  currentDate?: string | null;
  currentNotes?: string | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export function InterviewScheduler({
  applicationId,
  currentDate,
  currentNotes,
  isOpen,
  onClose,
  onUpdate,
}: InterviewSchedulerProps) {
  const [date, setDate] = useState(
    currentDate ? new Date(currentDate).toISOString().slice(0, 16) : ""
  );
  const [notes, setNotes] = useState(currentNotes || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/applications/${applicationId}/interview`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interviewDate: new Date(date).toISOString(),
          interviewNotes: notes.trim() || null,
        }),
      });

      if (res.ok) {
        toast.success("Interview scheduled");
        onUpdate();
        onClose();
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to schedule interview");
      }
    } catch (error) {
      toast.error("Failed to schedule interview");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClear = async () => {
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/applications/${applicationId}/interview`, {
        method: "DELETE",
      });

      if (res.ok) {
        toast.success("Interview cleared");
        setDate("");
        setNotes("");
        onUpdate();
        onClose();
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to clear interview");
      }
    } catch (error) {
      toast.error("Failed to clear interview");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-xl shadow-xl z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <IconCalendar className="h-5 w-5 text-[#800020]" />
                Schedule Interview
              </h2>
              <button
                onClick={onClose}
                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
              >
                <IconX className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Interview Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().slice(0, 16)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Interview Notes (optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add meeting link, agenda, or other notes..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020] resize-none"
                  rows={3}
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                {currentDate ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    disabled={isDeleting}
                    className="inline-flex items-center gap-2 px-4 py-2 text-red-600 text-sm font-medium hover:bg-red-50 rounded-lg disabled:opacity-50 transition-colors"
                  >
                    {isDeleting ? (
                      <IconLoader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <IconTrash className="h-4 w-4" />
                    )}
                    Clear Interview
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-gray-600 text-sm font-medium hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!date || isSubmitting}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#800020] text-white text-sm font-medium rounded-lg hover:bg-[#9a1a3a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? (
                      <IconLoader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <IconCheck className="h-4 w-4" />
                    )}
                    {currentDate ? "Update" : "Schedule"}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
