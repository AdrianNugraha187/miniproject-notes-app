export interface Note {
  id: string; // Gunakan crypto.randomUUID() agar unik & aman untuk React key
  title: string; // Judul catatan
  content: string; // Isi catatan (plain text atau markdown)
  createdAt: string; // ISO string (misal: new Date().toISOString())
  updatedAt: string; // ISO string, sangat berguna untuk fitur sorting "terakhir diubah"
  isPinned?: boolean; // Opsional: mudah dikembangkan untuk fitur pin nanti
  tags: string[];
  deletedAt?: string | null;
}

// Tipe helper untuk membuat note baru (tanpa id & timestamp otomatis)
export type CreateNoteInput = Pick<Note, "title" | "content" | "tags">;

// Tipe helper untuk update note
export type UpdateNoteInput = Partial<
  Pick<Note, "title" | "content" | "tags" | "isPinned">
>;
