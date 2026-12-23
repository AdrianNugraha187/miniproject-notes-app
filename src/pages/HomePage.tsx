import NoteForm from "../features/notes/components/NoteForm";
import NoteList from "../features/notes/components/NoteList";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section aria-label="Buat catatan baru">
        <NoteForm />
      </section>
      <section aria-label="Daftar catatan">
        <NoteList />
      </section>
    </div>
  );
}
