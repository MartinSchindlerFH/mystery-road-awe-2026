import { Evidence } from "../../lib/types";
import { formatDate } from "../../lib/utils";
import { useContext } from "react";
import { RelevanceBadge, StatusBadge } from "../../components/Badge";
import { CollaborationContext } from "../../contexts/CollaborationContext";

type EvidenceCardProp = {
  evidence: Evidence;
  handleShowEvidenceDetailView: () => void;
};

export function EvidenceCard({
  evidence,
  handleShowEvidenceDetailView,
}: EvidenceCardProp) {
  const bookmarkProvider = useContext(CollaborationContext);

  const isBookmarked = bookmarkProvider?.bookmarkIds.has(evidence.id) ?? false;

  return (
    <div
      className="evidence-card"
      key={evidence.id}
      onClick={handleShowEvidenceDetailView}
    >
      <button
        className={`bookmark-btn ${isBookmarked ? "active" : ""}`}
        aria-label={`Toggle bookmark for ${evidence.id}`}
        onClick={(event) => {
          // Prevent the higher-level handler opening the Detail view from firing
          event.stopPropagation();
          bookmarkProvider?.toggleBookmark(evidence.id);
        }}
      >
        <span className={"bookmark-icon"}>{isBookmarked ? "★" : "☆"}</span>
      </button>
      <h3>{evidence.title}</h3>
      <div className="evidence-meta">
        {`${evidence.id} · ${evidence.type} · ${formatDate(evidence.timestamp)}`}
      </div>
      <div className="evidence-summary">{evidence.summary}</div>
      {evidence.tags.indexOf("critical") !== -1 ? (
        <span className="badge badge-critical">Critical</span>
      ) : (
        ""
      )}
      <StatusBadge status={evidence.status} />
      <RelevanceBadge relevance={evidence.relevance} />
      <div>
        {evidence.tags.map((tag) => (
          <span className="tag-chip" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
