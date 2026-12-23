import { useMemo } from "react";
import { useNotesStore } from "../features/notes/store/useNotesStore";

export default function TrashPage() {
  const notes = useNotesStore((state) => state.notes);
  const restoreNote = useNotesStore((state) => state.restoreNote);
  const deletePermanently = useNotesStore((state) => state.deletePermanently);
  const emptyTrash = useNotesStore((state) => state.emptyTrash);

  const trashedNotes = useMemo(
    () =>
      notes
        .filter((n) => Boolean(n.deletedAt))
        .sort((a, b) => (b.deletedAt ?? "").localeCompare(a.deletedAt ?? "")),
    [notes],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-left text-xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl dark:text-ink-dark">
          Sampah ({trashedNotes.length})
        </h1>

        {trashedNotes.length > 0 && (
          <button
            type="button"
            onClick={emptyTrash}
            className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-[10px] border border-danger/40 bg-transparent px-4 py-2 text-sm font-medium text-danger transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transition-none sm:w-auto dark:border-danger-dark/40 dark:text-danger-dark dark:hover:bg-danger-dark/15 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-bg-dark"
          >
            Kosongkan Sampah
          </button>
        )}
      </div>

      {trashedNotes.length === 0 ? (
        <div className="rounded-[10px] border border-line bg-surface-subtle px-5 py-8 text-left dark:border-line-dark dark:bg-surface-subtle-dark">
          <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">
            Sampah kosong.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
          {trashedNotes.map((note) => (
            <li
              key={note.id}
              className="flex h-full min-w-0 flex-col rounded-[10px] border border-line bg-surface p-5 text-left dark:border-line-dark dark:bg-surface-dark"
            >
              <h2 className="wrap-break-word text-base font-semibold leading-snug tracking-[-0.02em] text-ink dark:text-ink-dark">
                {note.title}
              </h2>
              <p className="mt-2 line-clamp-3 flex-1 wrap-break-word text-sm leading-[1.6] text-ink-secondary dark:text-ink-secondary-dark">
                {note.content}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-line pt-3 dark:border-line-dark">
                <button
                  type="button"
                  onClick={() => restoreNote(note.id)}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[10px] border border-line bg-surface-subtle px-3.5 py-2 text-xs font-medium text-ink transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:hover:border-line-strong-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
                >
                  Pulihkan
                </button>

                <button
                  type="button"
                  onClick={() => deletePermanently(note.id)}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[10px] border border-danger/40 bg-transparent px-3.5 py-2 text-xs font-medium text-danger transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none dark:border-danger-dark/40 dark:text-danger-dark dark:hover:bg-danger-dark/15 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
                >
                  Hapus Permanen
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
