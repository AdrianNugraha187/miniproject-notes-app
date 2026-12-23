import { create } from "zustand";
import type { CreateNoteInput, Note, UpdateNoteInput } from "../types/note";
import { persist } from "zustand/middleware";

interface NoteState {
  // Data / State
  notes: Note[];
  searchQuery: string;
  lastTrashedId: string | null; // Untuk fitur Undo toast
}

interface NoteAction {
  addNote: (input: CreateNoteInput) => void;
  updateNote: (id: string, input: UpdateNoteInput) => void;
  togglePin: (id: string) => void;
  deleteNote: (id: string) => void;
  setSearchQuery: (query: string) => void;
  moveToTrash: (id: string) => void;
  restoreNote: (id: string) => void;
  deletePermanently: (id: string) => void;
  emptyTrash: () => void;
  clearLastTrashed: () => void;
}

type NoteStore = NoteState & NoteAction;

export const useNotesStore = create<NoteStore>()(
  persist(
    (set) => ({
      notes: [],
      searchQuery: "",
      lastTrashedId: null,

      addNote: (input) => {
        const now = new Date().toISOString();
        const newNote: Note = {
          id: crypto.randomUUID(),
          title: input.title || "Untitled Note",
          content: input.content || "",
          createdAt: now,
          updatedAt: now,
          isPinned: false,
          tags: input.tags ?? [],
        };

        set((state) => ({
          notes: [newNote, ...state.notes],
          selectedNoteId: newNote.id,
        }));
      },

      updateNote: (id, input) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? { ...note, ...input, updatedAt: new Date().toISOString() }
              : note,
          ),
        }));
      },

      togglePin: (id) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id ? { ...note, isPinned: !note.isPinned } : note,
          ),
        }));
      },

      deleteNote: (id) => {
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        }));
      },

      moveToTrash: (id) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? {
                  ...note,
                  deletedAt: new Date().toISOString(),
                  isPinned: false,
                }
              : note,
          ),

          lastTrashedId: id,
        }));
      },

      restoreNote: (id) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id ? { ...note, deletedAt: null } : note,
          ),
          lastTrashedId:
            state.lastTrashedId === id ? null : state.lastTrashedId,
        }));
      },

      deletePermanently: (id) => {
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        }));
      },

      emptyTrash: () => {
        set((state) => ({
          notes: state.notes.filter((note) => !note.deletedAt),
        }));
      },

      clearLastTrashed: () => set({ lastTrashedId: null }),

      setSearchQuery: (searchQuery) => set({ searchQuery }),
    }),
    {
      name: "notes-storage",
    },
  ),
);
