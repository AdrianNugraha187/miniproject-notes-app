import { Link, useLocation } from "@tanstack/react-router";

export default function Footer() {
  const pathname = useLocation({ select: (loc) => loc.pathname });
  const isAboutPage = pathname === "/about";

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3 text-xs text-ink-secondary sm:flex-row sm:items-center sm:justify-between dark:text-ink-secondary-dark">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="font-medium text-ink dark:text-ink-dark">
          Notes App
        </span>
        <span aria-hidden="true">•</span>
        <span>Catatan tersimpan lokal di browser ini.</span>
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <Link
          to="/about"
          aria-current={isAboutPage ? "page" : undefined}
          className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-[6px] px-1.5 font-medium transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transition-none dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-bg-dark ${
            isAboutPage
              ? "text-accent dark:text-accent-dark"
              : "text-ink-secondary hover:text-ink dark:text-ink-secondary-dark dark:hover:text-ink-dark"
          }`}
        >
          About
        </Link>
        <span aria-hidden="true">•</span>
        <span>Dibuat oleh Adrian Nugraha</span>
        <span aria-hidden="true">•</span>
        <a
          href="https://github.com/AdrianNugraha187/miniproject-notes-app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[6px] px-1.5 font-medium text-ink underline-offset-4 transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transition-none dark:text-ink-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-bg-dark"
        >
          GitHub Repo
        </a>
      </div>
    </div>
  );
}
