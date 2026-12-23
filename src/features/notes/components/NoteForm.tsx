import React, { useState } from "react";
import { useNotesStore } from "../store/useNotesStore";

export default function NoteForm() {
  // const notes = useNotesStore((state) => state.notes);
  const addNote = useNotesStore((state) => state.addNote);

  const [inputTitle, setInputTitle] = useState("");
  const [inputContent, setInputContent] = useState("");
  const [inputTags, setInputTags] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const parsedTags = Array.from(
      new Set(
        inputTags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      ),
    );

    addNote({
      title: inputTitle.trim(),
      content: inputContent,
      tags: parsedTags,
    });

    setInputTitle("");
    setInputContent("");
    setInputTags("");
  };
  return (
    <div className="rounded-[10px] border border-line bg-surface p-5 dark:border-line-dark dark:bg-surface-dark">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="title"
            className="block cursor-pointer text-sm font-medium text-ink dark:text-ink-dark"
          >
            Masukkan Judul Catatan
          </label>
          <input
            id="title"
            type="text"
            value={inputTitle}
            onChange={(e) => setInputTitle(e.target.value)}
            placeholder="Judul Catatan"
            className="min-h-[44px] w-full min-w-0 rounded-[10px] border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 motion-reduce:transition-none dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:placeholder:text-ink-muted-dark dark:hover:border-line-strong-dark dark:focus-visible:border-accent-dark dark:focus-visible:ring-accent-dark/30"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="content"
            className="block cursor-pointer text-sm font-medium text-ink dark:text-ink-dark"
          >
            Masukkan Deskripsi Catatan
          </label>
          <input
            id="content"
            type="text"
            value={inputContent}
            onChange={(e) => setInputContent(e.target.value)}
            placeholder="Deskripsi Catatan"
            className="min-h-[44px] w-full min-w-0 rounded-[10px] border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 motion-reduce:transition-none dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:placeholder:text-ink-muted-dark dark:hover:border-line-strong-dark dark:focus-visible:border-accent-dark dark:focus-visible:ring-accent-dark/30"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="tags"
            className="block cursor-pointer text-sm font-medium text-ink dark:text-ink-dark"
          >
            Tags (pisahkan dengan koma)
          </label>
          <input
            id="tags"
            type="text"
            value={inputTags}
            onChange={(e) => setInputTags(e.target.value)}
            placeholder="Kerja, Ide, Belajar"
            className="min-h-[44px] w-full min-w-0 rounded-[10px] border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-line-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 motion-reduce:transition-none dark:border-line-dark dark:bg-surface-subtle-dark dark:text-ink-dark dark:placeholder:text-ink-muted-dark dark:hover:border-line-strong-dark dark:focus-visible:border-accent-dark dark:focus-visible:ring-accent-dark/30"
          />
        </div>

        <div className="flex pt-1 sm:justify-end">
          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-accent px-5 py-2.5 text-sm font-medium text-surface transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-accent-hover active:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none sm:w-auto dark:bg-accent-dark dark:text-bg-dark dark:hover:bg-accent-dark/90 dark:active:bg-accent-dark/80 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-surface-dark"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
