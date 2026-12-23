import {
  Link,
  useLocation,
  useNavigate,
  useSearch,
} from "@tanstack/react-router";
import NoteSearch from "../features/notes/components/NoteSearch";

export default function Navbar() {
  const pathname = useLocation({ select: (loc) => loc.pathname });
  const isHomePage = pathname === "/";
  const isTrashPage = pathname === "/trash";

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
        <div className="order-3 w-full min-w-0 sm:order-2 sm:max-w-md sm:flex-1 [&_input]:min-h-11 [&_input]:w-full [&_input]:min-w-0 [&_input]:rounded-[10px] [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3.5 [&_input]:py-2 [&_input]:text-sm [&_input]:text-ink [&_input]:placeholder:text-ink-muted [&_input]:transition-colors [&_input]:duration-140 [&_input]:ease-[cubic-bezier(0.2,0,0,1)] [&_input]:hover:border-line-strong [&_input]:focus-visible:border-accent [&_input]:focus-visible:outline-none [&_input]:focus-visible:ring-2 [&_input]:focus-visible:ring-accent/25 motion-reduce:[&_input]:transition-none dark:[&_input]:border-line-dark dark:[&_input]:bg-surface-subtle-dark dark:[&_input]:text-ink-dark dark:[&_input]:placeholder:text-ink-muted-dark dark:[&_input]:hover:border-line-strong-dark dark:[&_input]:focus-visible:border-accent-dark dark:[&_input]:focus-visible:ring-accent-dark/30">
          <NoteSearch value={q} onChange={handleSearchChange} />
        </div>
      )}

      <div className="order-2 flex shrink-0 items-center sm:order-3">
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
      </div>
    </nav>
  );
}
