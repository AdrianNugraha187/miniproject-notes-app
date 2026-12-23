import { getRouteApi, Link, useNavigate } from "@tanstack/react-router";
import React, { useState } from "react";
import { useNotesStore } from "../features/notes/store/useNotesStore";

const routeApi = getRouteApi("/notes/$noteId");

export default function NoteDetailPage() {
  const { noteId } = routeApi.useParams();

  const navigate = useNavigate();

  const note = useNotesStore((state) =>
    state.notes.find((n) => n.id === noteId && !n.deletedAt),
  );
  const updateNote = useNotesStore((state) => state.updateNote);
  const moveToTrash = useNotesStore((state) => state.moveToTrash);
  const togglePin = useNotesStore((state) => state.togglePin);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  if (!note) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <div className="space-y-4 rounded-[10px] border border-line bg-surface p-5 text-left sm:p-6 dark:border-line-dark dark:bg-surface-dark">
          <div className="space-y-1.5">
            <h1 className="text-xl font-semibold leading-[1.25] tracking-[-0.02em] text-ink dark:text-ink-dark">
              Catatan tidak ditemukan
            </h1>
            <p className="text-sm leading-[1.6] text-ink-secondary dark:text-ink-secondary-dark">
              Catatan mungkin sudah dihapus atau link tidak valid.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[10px] border border-line bg-surface-subtle px-4 py-2 text-sm font-medium text-ink transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:hover:border-line-strong-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  const handleStartEdit = () => {
    setTitle(note.title);
    setContent(note.content);
    setTags((note.tags ?? []).join(", "));
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedTags = Array.from(
      new Set(
        tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      ),
    );

    updateNote(note.id, {
      title: title.trim() || "Untitle Note",
      content: content || "",
      tags: parsedTags,
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    moveToTrash(note.id);
    navigate({ to: "/" });
  };

  // 2. Mode Edit Penuh
  if (isEditing) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <div className="rounded-[10px] border border-line bg-surface p-5 sm:p-6 dark:border-line-dark dark:bg-surface-dark">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="detail-title"
                className="block cursor-pointer text-sm font-medium text-ink dark:text-ink-dark"
              >
                Judul
              </label>
              <input
                id="detail-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="min-h-[44px] w-full min-w-0 rounded-[10px] border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 motion-reduce:transition-none dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:placeholder:text-ink-muted-dark dark:hover:border-line-strong-dark dark:focus-visible:border-accent-dark dark:focus-visible:ring-accent-dark/30"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="detail-content"
                className="block cursor-pointer text-sm font-medium text-ink dark:text-ink-dark"
              >
                Isi Catatan
              </label>
              <textarea
                id="detail-content"
                rows={10}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[44px] w-full min-w-0 resize-y rounded-[10px] border border-line bg-bg px-3.5 py-2.5 text-sm leading-[1.6] text-ink placeholder:text-ink-muted transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 motion-reduce:transition-none dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:placeholder:text-ink-muted-dark dark:hover:border-line-strong-dark dark:focus-visible:border-accent-dark dark:focus-visible:ring-accent-dark/30"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="detail-tags"
                className="block cursor-pointer text-sm font-medium text-ink dark:text-ink-dark"
              >
                Tags (pisahkan dengan koma)
              </label>
              <input
                id="detail-tags"
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="min-h-[44px] w-full min-w-0 rounded-[10px] border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 motion-reduce:transition-none dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:placeholder:text-ink-muted-dark dark:hover:border-line-strong-dark dark:focus-visible:border-accent-dark dark:focus-visible:ring-accent-dark/30"
              />
            </div>

            <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[10px] border border-line bg-surface-subtle px-4 py-2 text-sm font-medium text-ink transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:w-auto dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:hover:border-line-strong-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-accent px-5 py-2 text-sm font-medium text-surface transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-accent-hover active:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:w-auto dark:bg-accent-dark dark:text-bg-dark dark:hover:bg-accent-dark/90 dark:active:bg-accent-dark/80 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <div>
        <Link
          to="/"
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[10px] border border-transparent px-3 text-sm font-medium text-ink-secondary transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line hover:bg-surface-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transition-none dark:text-ink-secondary-dark dark:hover:border-line-dark dark:hover:bg-surface-subtle-dark dark:hover:text-ink-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-bg-dark"
        >
          ← Kembali
        </Link>
      </div>

      <article className="rounded-[10px] border border-line bg-surface p-5 text-left sm:p-6 dark:border-line-dark dark:bg-surface-dark">
        <h1 className="break-words text-2xl font-semibold leading-[1.25] tracking-[-0.02em] text-ink sm:text-[1.875rem] dark:text-ink-dark">
          {note.title}
        </h1>

        <p className="mt-4 whitespace-pre-wrap break-words text-base leading-[1.6] text-ink-secondary dark:text-ink-secondary-dark">
          {note.content}
        </p>

        {(note.tags ?? []).length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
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

        <div className="mt-5 border-t border-line pt-4 dark:border-line-dark">
          <small className="text-xs text-ink-muted dark:text-ink-muted-dark">
            Terakhir diubah: {new Date(note.updatedAt).toLocaleString("id-ID")}
          </small>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 border-t border-line pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between dark:border-line-dark">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleStartEdit}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-accent px-5 py-2 text-sm font-medium text-surface transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-accent-hover active:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:w-auto dark:bg-accent-dark dark:text-bg-dark dark:hover:bg-accent-dark/90 dark:active:bg-accent-dark/80 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
            >
              Edit
            </button>
            <button
              type="button"
              aria-pressed={note.isPinned}
              onClick={() => togglePin(note.id)}
              className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[10px] border px-4 py-2 text-sm font-medium transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:w-auto dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark ${
                note.isPinned
                  ? "border-accent/40 bg-accent-subtle text-accent dark:border-accent-dark/40 dark:bg-accent-subtle-dark dark:text-accent-dark"
                  : "border-line bg-surface-subtle text-ink hover:border-line-strong dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:hover:border-line-strong-dark"
              }`}
            >
              {note.isPinned ? "Unpin" : "Pin"}
            </button>
          </div>

          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[10px] border border-transparent px-4 py-2 text-sm font-medium text-ink-secondary transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line hover:bg-surface-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:w-auto dark:text-ink-secondary-dark dark:hover:border-line-dark dark:hover:bg-surface-subtle-dark dark:hover:text-ink-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
          >
            Hapus Catatan
          </button>
        </div>
      </article>
    </div>
  );
}
