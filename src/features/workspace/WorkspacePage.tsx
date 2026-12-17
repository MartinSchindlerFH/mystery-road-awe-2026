import { PageSection } from "../../components/PageSection";
import { HypothesisCard } from "./HypothesisCard";
import { BookmarkedEvidenceSection } from "./BookmarkedEvidenceSection";
import { PersonalNotesSection } from "./PersonalNotesSection";
import { useContext } from "react";
import { BookmarkContext } from "../../App";
import { loadNoteForEvidence } from "../../../js/localStorage";
import { fetchEvidence, fetchPeople } from "../../../js/data";
import { MultiLoadable } from "../../components/Loadable";

export function WorkspacePage() {
  const bookmarkProvider = useContext(BookmarkContext);

  const {
    data: people,
    loading: peopleLoading,
    error: peopleError,
  } = fetchPeople();
  const {
    data: evidence,
    loading: evidenceLoading,
    error: evidenceError,
  } = fetchEvidence();

  return (
    <MultiLoadable
      loadings={[peopleLoading, evidenceLoading]}
      errorMessages={[peopleError, evidenceError]}
    >
      <PageSection title="Investigator Workspace">
        <div className="workspace-grid">
          <BookmarkedEvidenceSection
            bookmarkedEvidence={evidence.filter(
              (ev) => bookmarkProvider?.bookmarkedIds.has(ev.id) ?? false,
            )}
          />

          <PersonalNotesSection
            evidenceNotes={evidence
              .map((ev) => ({
                ev: ev,
                note: loadNoteForEvidence(ev.id),
              }))
              .filter(({ note }) => note !== "")
              .map(({ ev, note }) => ({
                id: ev.id,
                title: ev.title,
                note: note,
              }))}
          />
        </div>

        <HypothesisCard people={people} evidence={evidence} />
      </PageSection>
    </MultiLoadable>
  );
}
