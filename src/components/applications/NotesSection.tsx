"use client";

import { useState } from "react";
import {
  IconNotes,
  IconSend,
  IconTrash,
  IconUser,
  IconLoader2,
} from "@tabler/icons-react";
import toast from "react-hot-toast";

interface Note {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  author: {
    id: string;
    username: string;
    email: string;
  };
}

interface NotesSectionProps {
  applicationId: string;
  notes: Note[];
  onNotesChange: () => void;
}

export function NotesSection({
  applicationId,
  notes,
  onNotesChange,
}: NotesSectionProps) {
  const [newNote, setNewNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingNoteId, setDeletingNoteId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/applications/${applicationId}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newNote.trim() }),
      });

      if (res.ok) {
        setNewNote("");
        onNotesChange();
        toast.success("Note added");
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to add note");
      }
    } catch (error) {
      toast.error("Failed to add note");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (noteId: string) => {
    if (deletingNoteId) return;

    setDeletingNoteId(noteId);
    try {
      const res = await fetch(
        `/api/applications/${applicationId}/notes?noteId=${noteId}`,
        {
          method: "DELETE",
        }
      );

      if (res.ok) {
        onNotesChange();
        toast.success("Note deleted");
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to delete note");
      }
    } catch (error) {
      toast.error("Failed to delete note");
    } finally {
      setDeletingNoteId(null);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <IconNotes className="h-4 w-4" />
        Notes ({notes.length})
      </h3>

      {/* Add note form */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Add a note about this candidate..."
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020] resize-none"
          rows={3}
        />
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!newNote.trim() || isSubmitting}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#800020] text-white text-sm font-medium rounded-lg hover:bg-[#9a1a3a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? (
              <IconLoader2 className="h-4 w-4 animate-spin" />
            ) : (
              <IconSend className="h-4 w-4" />
            )}
            Add Note
          </button>
        </div>
      </form>

      {/* Notes list */}
      <div className="space-y-3">
        {notes.length === 0 ? (
          <div className="text-center py-6 text-gray-500 text-sm">
            No notes yet. Add your first note above.
          </div>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className="bg-gray-50 rounded-lg p-3 group relative"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                  <div className="h-6 w-6 bg-gray-200 rounded-full flex items-center justify-center">
                    <IconUser className="h-3 w-3 text-gray-500" />
                  </div>
                  <span className="font-medium text-gray-700">
                    {note.author.username}
                  </span>
                  <span>-</span>
                  <span>
                    {new Date(note.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(note.id)}
                  disabled={deletingNoteId === note.id}
                  className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-all disabled:opacity-50"
                  title="Delete note"
                >
                  {deletingNoteId === note.id ? (
                    <IconLoader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <IconTrash className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                {note.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
