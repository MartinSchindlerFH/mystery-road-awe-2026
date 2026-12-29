/*
import { createContext, ReactNode, useState } from "react";
import { loadBookmarks, saveBookmarks } from "../lib/localStorage";

type BookmarkContextValue = {
  bookmarkedIds: Set<string>;
  toggleBookmark: (id: string) => void;
};

export const BookmarkContext = createContext<BookmarkContextValue | null>(null);

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarkedIds, setBookmarkedIds] =
    useState<Set<string>>(loadBookmarks());

  function toggleBookmark(evidenceId: string) {
    const next = new Set(bookmarkedIds);
    if (next.has(evidenceId)) {
      next.delete(evidenceId);
    } else {
      next.add(evidenceId);
    }

    setBookmarkedIds(next);
    saveBookmarks(next);
  }

  return (
    <BookmarkContext.Provider value={{ bookmarkedIds, toggleBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
}
*/
