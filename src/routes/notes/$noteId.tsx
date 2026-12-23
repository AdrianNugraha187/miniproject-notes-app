import { createFileRoute } from "@tanstack/react-router";
import NoteDetailPage from "../../pages/NoteDetailPage";

export const Route = createFileRoute("/notes/$noteId")({
  component: NoteDetailPage,
});
