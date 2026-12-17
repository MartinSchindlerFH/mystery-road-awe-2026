import { Navigate, Route, Routes } from "react-router";
import { DashboardPage } from "./features/dashboard/DashboardPage.jsx";
import { EvidencePage } from "./features/evidence/EvidencePage.jsx";
import { PeopleLocationPage } from "./features/peopleLocations/PeopleLocationPage";
import { PersonDetailPage } from "./features/peopleLocations/PersonDetailPage.jsx";
import { TimelinePage } from "./features/timeline/TimelinePage.jsx";
import { WorkspacePage } from "./features/workspace/WorkspacePage.jsx";
import { AppFooter } from "./shell/AppFooter.jsx";
import { AppHeader } from "./shell/AppHeader.jsx";
import { NotFoundPage } from "./shell/NotFoundPage.jsx";
import { createContext, ReactNode, useState } from "react";
import { loadBookmarks, saveBookmarks } from "../js/localStorage";

export function App() {
  return (
    <>
      <AppHeader />
      <main className="app-main">
        <Pages />
      </main>
      <AppFooter />
    </>
  );
}

function Pages() {
  return (
    <BookmarkProvider>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/evidence" element={<EvidencePage />} />
        <Route path="/team" element={<Navigate to="/team/people" replace />} />
        <Route
          path="/team/people"
          element={<PeopleLocationPage tab="people" />}
        />

        <Route path="/team/people/:personId" element={<PersonDetailPage />} />

        <Route
          path="/team/locations"
          element={<PeopleLocationPage tab="locations" />}
        />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/workspace" element={<WorkspacePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BookmarkProvider>
  );
}

// --------------------------- Bookmark Context ----------------------------------
type BookmarkContextValue = {
  bookmarkedIds: Set<string>;
  toggleBookmark: (id: string) => void;
};

export const BookmarkContext = createContext<BookmarkContextValue | null>(null);

function BookmarkProvider({ children }: { children: ReactNode }) {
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
