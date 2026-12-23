interface NoteSearchProps {
  value: string;
  onChange: (newQuery: string) => void;
}

export default function NoteSearch({ value, onChange }: NoteSearchProps) {
  return (
    <div className="relative w-full min-w-0">
      <label htmlFor="note-search" className="sr-only">
        Cari catatan
      </label>
      <input
        id="note-search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Cari Catatan..."
        className="min-h-[44px] w-full min-w-0 rounded-[10px] border border-line bg-bg py-2.5 pr-11 pl-3.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 motion-reduce:transition-none dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:placeholder:text-ink-muted-dark dark:hover:border-line-strong-dark dark:focus-visible:border-accent-dark dark:focus-visible:ring-accent-dark/30"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Hapus pencarian"
          className="absolute inset-y-0 right-0 flex min-h-[44px] w-11 cursor-pointer items-center justify-center rounded-r-[10px] text-ink-muted transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset motion-reduce:transition-none dark:text-ink-muted-dark dark:hover:text-ink-dark dark:focus-visible:ring-accent-dark"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
