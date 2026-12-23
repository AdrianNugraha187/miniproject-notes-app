import { Link } from "@tanstack/react-router";

export default function PageNotFound() {
  return (
    <div className="mx-auto w-full max-w-lg px-4 py-12 sm:py-20">
      <div className="space-y-5 rounded-[10px] border border-line bg-surface p-6 text-left dark:border-line-dark dark:bg-surface-dark">
        <div className="space-y-2">
          <p className="font-mono text-sm text-ink-muted dark:text-ink-muted-dark">
            404
          </p>
          <h1 className="text-xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl dark:text-ink-dark">
            Halaman tidak ditemukan
          </h1>
          <p className="text-sm leading-[1.6] text-ink-secondary dark:text-ink-secondary-dark">
            Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.
          </p>
        </div>

        <div className="pt-1">
          <Link
            to="/"
            className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-[10px] bg-accent px-5 py-2 text-sm font-medium text-surface transition-colors duration-140 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-accent-hover active:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:w-auto dark:bg-accent-dark dark:text-bg-dark dark:hover:bg-accent-dark/90 dark:active:bg-accent-dark/80 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
