import { PageSection } from "../../components/PageSection";
import { HypothesisCard } from "./HypothesisCard";
import { BookmarkedEvidenceSection } from "./BookmarkedEvidenceSection";
import { PersonalNotesSection } from "./PersonalNotesSection";
import { useContext } from "react";
import { loadNoteForEvidence } from "../../lib/localStorage";
import { fetchEvidence, fetchPeople } from "../../lib/data";
import { MultiLoadable } from "../../components/Loadable";
import { CollaborationContext } from "../../contexts/CollaborationContext";
import { PresenceBadge } from "../../components/PresenceBadge";

export function WorkspacePage() {
  const collaborationProvider = useContext(CollaborationContext);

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
        <PresenceBadge
          ownDisplayName={collaborationProvider?.ownUsername}
          participants={collaborationProvider?.connectedUsers}
          connectionState={collaborationProvider?.connectionState}
        />
        <div className="workspace-grid">
          <BookmarkedEvidenceSection
            bookmarkedEvidence={evidence.filter(
              (ev) => collaborationProvider?.bookmarkIds.has(ev.id) ?? false,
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
