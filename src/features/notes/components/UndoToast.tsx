import { useEffect } from "react";
import { useNotesStore } from "../store/useNotesStore";

export default function UndoToast() {
  const lastTrashedId = useNotesStore((state) => state.lastTrashedId);
  const restoreNote = useNotesStore((state) => state.restoreNote);
  const clearLastTrashed = useNotesStore((state) => state.clearLastTrashed);

  useEffect(() => {
    if (!lastTrashedId) return;

    const timer = setTimeout(() => {
      clearLastTrashed();
    }, 5000);

    return () => clearTimeout(timer);
  }, [clearLastTrashed, lastTrashedId]);

  if (!lastTrashedId) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 left-4 z-50 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-line-strong bg-surface px-4 py-3 text-sm text-ink shadow-popover sm:right-6 sm:bottom-6 sm:left-auto sm:flex-nowrap sm:justify-start dark:border-line-strong-dark dark:bg-surface-dark dark:text-ink-dark dark:shadow-popover-dark"
    >
      <span className="min-w-0 flex-1 text-left leading-snug">
        Catatan dipindahkan ke sampah
      </span>
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => restoreNote(lastTrashedId)}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md px-3 text-sm font-medium text-accent transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-accent-subtle hover:text-accent-hover active:bg-accent-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:min-h-9 dark:text-accent-dark dark:hover:bg-accent-subtle-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={clearLastTrashed}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md px-2.5 text-sm font-medium text-ink-secondary transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-surface-subtle hover:text-ink active:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:min-h-9 dark:text-ink-secondary-dark dark:hover:bg-surface-subtle-dark dark:hover:text-ink-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
