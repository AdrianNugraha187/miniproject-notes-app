import { Link, type ErrorComponentProps } from "@tanstack/react-router";

export default function ErrorPage({
  error,
  reset,
}: Partial<ErrorComponentProps>) {
  const errorMessage =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : null;

  const handleRetry = () => {
    if (reset) {
      reset();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-12 sm:py-20">
      <div className="space-y-5 rounded-[10px] border border-line bg-surface p-6 text-left dark:border-line-dark dark:bg-surface-dark">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 text-danger dark:text-danger-dark"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
            <h1 className="text-xl font-semibold leading-[1.25] tracking-[-0.02em] text-ink sm:text-2xl dark:text-ink-dark">
              Terjadi kesalahan
            </h1>
          </div>
          <p className="text-sm leading-[1.6] text-ink-secondary dark:text-ink-secondary-dark">
            Halaman tidak dapat ditampilkan saat ini. Silakan coba lagi atau
            kembali ke beranda.
          </p>
        </div>

        {errorMessage && (
          <pre className="whitespace-pre-wrap break-words rounded-[6px] border border-line bg-surface-subtle p-3 font-mono text-xs leading-[1.6] text-ink-secondary dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-secondary-dark">
            {errorMessage}
          </pre>
        )}

        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-accent px-5 py-2 text-sm font-medium text-surface transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-accent-hover active:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:w-auto dark:bg-accent-dark dark:text-bg-dark dark:hover:bg-accent-dark/90 dark:active:bg-accent-dark/80 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
          >
            {reset ? "Coba Lagi" : "Muat Ulang"}
          </button>
          <Link
            to="/"
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[10px] border border-line bg-surface-subtle px-4 py-2 text-sm font-medium text-ink transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:w-auto dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:hover:border-line-strong-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
