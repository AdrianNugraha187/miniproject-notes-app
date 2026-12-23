import {
  Link,
  useLocation,
  useNavigate,
  useSearch,
} from "@tanstack/react-router";
import NoteSearch from "../features/notes/components/NoteSearch";
import { useThemeStore } from "../features/notes/store/useThemeStore";

export default function Navbar() {
  const pathname = useLocation({ select: (loc) => loc.pathname });
  const isHomePage = pathname === "/";
  const isTrashPage = pathname === "/trash";

  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const isDark = theme === "dark";

  const search = useSearch({ strict: false }) as { q?: string };
  const q = search.q ?? "";
  const navigate = useNavigate();

  const handleSearchChange = (newQuery: string) => {
    navigate({
      to: "/",
      search: (prev) => ({
        ...prev,
        q: newQuery.trim() ? newQuery : undefined,
      }),
    });
  };

  return (
    <nav
      aria-label="Navigasi utama"
      className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-4 py-2.5 sm:flex-nowrap sm:py-3"
    >
      <div className="order-1 flex shrink-0 items-center">
        <Link
          to="/"
          aria-current={isHomePage ? "page" : undefined}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-1 text-base font-semibold tracking-[-0.02em] text-ink transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] hover:text-accent active:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none dark:text-ink-dark dark:hover:text-accent-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
        >
          Notes App
        </Link>
      </div>

      {isHomePage && (
        <div className="order-3 w-full min-w-0 sm:order-2 sm:max-w-md sm:flex-1">
          <NoteSearch value={q} onChange={handleSearchChange} />
        </div>
      )}

      <div className="order-2 flex shrink-0 items-center gap-2 sm:order-3">
        <Link
          to="/trash"
          aria-current={isTrashPage ? "page" : undefined}
          className={`inline-flex min-h-11 cursor-pointer items-center rounded-[10px] border px-3.5 text-sm font-medium transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark ${
            isTrashPage
              ? "border-line bg-accent-subtle text-accent dark:border-line-dark dark:bg-accent-subtle-dark dark:text-accent-dark"
              : "border-transparent text-ink-secondary hover:border-line hover:bg-surface-subtle hover:text-ink active:bg-surface-subtle dark:text-ink-secondary-dark dark:hover:border-line-dark dark:hover:bg-surface-subtle-dark dark:hover:text-ink-dark dark:active:bg-surface-subtle-dark"
          }`}
        >
          Sampah
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
          aria-pressed={isDark}
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[10px] border border-transparent text-ink-secondary transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] hover:border-line hover:bg-surface-subtle hover:text-ink active:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none dark:text-ink-secondary-dark dark:hover:border-line-dark dark:hover:bg-surface-subtle-dark dark:hover:text-ink-dark dark:active:bg-surface-subtle-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
        >
          {isDark ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}
