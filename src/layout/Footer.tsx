export default function Footer() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-5 text-xs text-ink-secondary sm:flex-row sm:items-center sm:justify-between dark:text-ink-secondary-dark">
      <p className="font-medium text-ink dark:text-ink-dark">Notes App</p>
      <p>Catatan tersimpan lokal di browser ini.</p>
    </div>
  );
}
