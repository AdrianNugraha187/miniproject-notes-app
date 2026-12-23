import { useMemo, useState } from "react";
import { useNotesStore } from "../store/useNotesStore";
import { getRouteApi } from "@tanstack/react-router";
import NoteCard from "./NoteCard";
import { useDebounce } from "../../../hooks/useDebounce";

const routeApi = getRouteApi("/");

export default function NoteList() {
  const notes = useNotesStore((state) => state.notes);
  const { q = "", sort = "default" } = routeApi.useSearch();
  const debouncedQuery = useDebounce(q, 400); // opsional jika mau debounce filter

  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    notes.forEach((note) => {
      (note.tags ?? []).forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
  }, [notes]);

  const prossecedNotes = useMemo(() => {
    const query = debouncedQuery.toLowerCase().trim();

    const filtered = notes.filter((note) => {
      if (note.deletedAt) return false;
      const matchesQuery =
        !query ||
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query);

      const matchesTag =
        !selectedTag || (note.tags ?? []).includes(selectedTag);

      return matchesQuery && matchesTag;
    });

    return [...filtered].sort((a, b) => {
      if (a.isPinned !== b.isPinned) {
        return a.isPinned ? -1 : 1;
      }

      if (sort === "newest") {
        return b.createdAt.localeCompare(a.createdAt);
      }

      if (sort === "oldest") {
        return a.createdAt.localeCompare(b.createdAt);
      }

      return b.updatedAt.localeCompare(a.updatedAt);
    });
  }, [notes, debouncedQuery, sort, selectedTag]);

  const totalNotes = prossecedNotes.length;
  const pinnedNotes = prossecedNotes.filter((note) => note.isPinned).length;
  const hasActiveFilter = Boolean(debouncedQuery.trim() || selectedTag);

  return (
    <div className="space-y-4">
      {allTags.length > 0 && (
        <div
          role="group"
          aria-label="Filter tag"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedTag === null}
            onClick={() => setSelectedTag(null)}
            className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transition-none sm:min-h-9 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-bg-dark ${
              selectedTag === null
                ? "border-accent/40 bg-accent-subtle text-accent dark:border-accent-dark/40 dark:bg-accent-subtle-dark dark:text-accent-dark"
                : "border-line bg-surface-subtle text-ink-secondary hover:border-line-strong hover:text-ink dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-secondary-dark dark:hover:border-line-strong-dark dark:hover:text-ink-dark"
            }`}
          >
            Semua
          </button>
          {allTags.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedTag(isActive ? null : tag)}
                className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transition-none sm:min-h-9 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-bg-dark ${
                  isActive
                    ? "border-accent/40 bg-accent-subtle text-accent dark:border-accent-dark/40 dark:bg-accent-subtle-dark dark:text-accent-dark"
                    : "border-line bg-surface-subtle text-ink-secondary hover:border-line-strong hover:text-ink dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-secondary-dark dark:hover:border-line-strong-dark dark:hover:text-ink-dark"
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      )}

      {totalNotes > 0 ? (
        <>
          <p className="text-left text-xs text-ink-muted dark:text-ink-muted-dark">
            {totalNotes} catatan
            {pinnedNotes > 0 ? ` (${pinnedNotes} disematkan)` : ""}
          </p>
          <ul className="grid grid-cols-1 gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
            {prossecedNotes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </ul>
        </>
      ) : (
        <div className="rounded-[10px] border border-line bg-surface-subtle px-5 py-8 text-left dark:border-line-dark dark:bg-surface-subtle-dark">
          <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">
            {hasActiveFilter
              ? "Tidak ada catatan yang cocok dengan filter saat ini."
              : "Belum ada catatan."}
          </p>
        </div>
      )}
    </div>
  );
}
