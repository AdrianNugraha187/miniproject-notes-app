import { Link } from "@tanstack/react-router";
import { useNotesStore } from "../store/useNotesStore";
import type { Note } from "../types/note";

interface NoteCardProps {
  note: Note;
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 17v5" />
      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
    </svg>
  );
}

export default function NoteCard({ note }: NoteCardProps) {
  const toggleNote = useNotesStore((state) => state.togglePin);

  return (
    <li className="flex h-full min-w-0 flex-col rounded-[10px] border border-line bg-surface p-5 text-left transition-[box-shadow,border-color] duration-[200ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong hover:shadow-subtle motion-reduce:transition-none dark:border-line-dark dark:bg-surface-dark dark:hover:border-line-strong-dark dark:hover:shadow-none">
      <Link
        to="/notes/$noteId"
        params={{ noteId: note.id }}
        className="block flex-1 space-y-2 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
      >
        <div className="flex items-start justify-between gap-2">
          <h2 className="break-words text-base font-semibold leading-snug tracking-[-0.02em] text-ink dark:text-ink-dark">
            {note.title}
          </h2>
          {note.isPinned && (
            <PinIcon className="mt-1 shrink-0 text-accent dark:text-accent-dark" />
          )}
        </div>
        <p className="line-clamp-3 break-words text-sm leading-[1.6] text-ink-secondary dark:text-ink-secondary-dark">
          {note.content}
        </p>
      </Link>

      {(note.tags ?? []).length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-surface-subtle px-2.5 py-0.5 text-xs font-medium text-ink-secondary dark:bg-surface-subtle-dark dark:text-ink-secondary-dark"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center justify-end border-t border-line pt-3 dark:border-line-dark">
        <button
          type="button"
          aria-pressed={note.isPinned}
          aria-label={
            note.isPinned ? "Lepas pin catatan" : "Sematkan pin catatan"
          }
          onClick={() => toggleNote(note.id)}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-xs font-medium transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:min-h-[36px] dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark ${
            note.isPinned
              ? "border-accent/40 bg-accent-subtle text-accent hover:bg-accent-subtle/80 dark:border-accent-dark/40 dark:bg-accent-subtle-dark dark:text-accent-dark dark:hover:bg-accent-subtle-dark/80"
              : "border-line bg-transparent text-ink-secondary hover:border-line-strong hover:bg-surface-subtle hover:text-ink dark:border-line-dark dark:text-ink-secondary-dark dark:hover:border-line-strong-dark dark:hover:bg-surface-subtle-dark dark:hover:text-ink-dark"
          }`}
        >
          <PinIcon className="shrink-0" />
          <span>{note.isPinned ? "Lepas Pin" : "Pin"}</span>
        </button>
      </div>
    </li>
  );
}
