import { CaseSummaryCard } from "./CaseSummaryCard.jsx";
import { IntroCard } from "./IntroCard.jsx";
import { PageSection } from "../../components/PageSection.jsx";
import { RecentEvidenceList } from "./RecentEvidenceList.jsx";
import { RecentTimelineList } from "./RecentTimelineList.jsx";
import { ReviewProgress } from "./ReviewProgress.jsx";
import { StatCard } from "./StatCard.jsx";
import { useContext } from "react";
import {
  fetchCase,
  fetchEvidence,
  fetchLocations,
  fetchPeople,
  fetchTimeline,
} from "../../lib/data";
import { MultiLoadable } from "../../components/Loadable";
import { CollaborationContext } from "../../contexts/CollaborationContext";

export function DashboardPage() {
  const bookmarkProvider = useContext(CollaborationContext);

  const {
    data: caseData,
    loading: caseLoading,
    error: caseError,
  } = fetchCase();
  const {
    data: people,
    loading: peopleLoading,
    error: peopleError,
  } = fetchPeople();
  const {
    data: timeline,
    loading: timelineLoading,
    error: timelineError,
  } = fetchTimeline();
  const {
    data: locations,
    loading: locationsLoading,
    error: locationsError,
  } = fetchLocations();
  const {
    data: evidence,
    loading: evidenceLoading,
    error: evidenceError,
  } = fetchEvidence();

  const reviewedCount = evidence.filter(
    (ev) => ev.status.toLowerCase() === "reviewed",
  ).length;
  const recentEvidence = evidence.slice(-5).reverse();
  const recentTimeline = timeline.slice(-5).reverse();

  return (
    <MultiLoadable
      loadings={[
        caseLoading,
        peopleLoading,
        timelineLoading,
        locationsLoading,
        evidenceLoading,
      ]}
      errorMessages={[
        caseError,
        peopleError,
        timelineError,
        locationsError,
        evidenceError,
      ]}
    >
      <PageSection title="Case Dashboard">
        <IntroCard />
        <CaseSummaryCard caseData={caseData} />
        <div className="stat-grid">
          <StatCard value={evidence.length} label="Evidence items" />
          <StatCard value={people.length} label="People" />
          <StatCard value={locations.length} label="Locations" />
          <StatCard
            value={bookmarkProvider?.bookmarkIds.size ?? 0}
            label="Bookmarked"
          />
          <StatCard value={reviewedCount} label="Reviewed" />
        </div>
        <ReviewProgress reviewed={reviewedCount} total={evidence.length} />
        <div className="dashboard-columns">
          <RecentEvidenceList evidence={recentEvidence} />
          <RecentTimelineList events={recentTimeline} />
        </div>
      </PageSection>
    </MultiLoadable>
  );
}
