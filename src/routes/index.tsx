import { createFileRoute } from "@tanstack/react-router";
import HomePage from "../pages/HomePage";

export type SortOption = "default" | "newest" | "oldest" | "updated";

interface NoteSearch {
  q?: string;
  sort?: SortOption;
}

const VALID_SORT: SortOption[] = ["default", "newest", "oldest", "updated"];

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): NoteSearch => {
    const sortParam = search.sort;
    const isValidSort =
      typeof sortParam === "string" &&
      VALID_SORT.includes(sortParam as SortOption);
    return {
      q: typeof search.q === "string" ? search.q : undefined,
      sort:
        isValidSort && sortParam !== "default"
          ? (sortParam as SortOption)
          : undefined,
    };
  },
  component: HomePage,
});
