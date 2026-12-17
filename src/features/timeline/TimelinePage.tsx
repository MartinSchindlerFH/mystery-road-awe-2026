import { useSearchParams } from "react-router";
import { PageSection } from "../../components/PageSection.jsx";
import { TimelineList } from "./TimelineList.jsx";
import { TimelineToolbar } from "./TimelineToolbar.jsx";
import { useReducer, useState } from "react";
import { TimelineEvidenceModal } from "./TimelineEvidenceModal";
import { getObjectById } from "../../../js/utils";
import { Evidence } from "../../../js/types";
import {
  fetchEvidence,
  fetchLocations,
  fetchPeople,
  fetchTimeline,
} from "../../../js/data";
import { MultiLoadable } from "../../components/Loadable";

export function TimelinePage() {
  const [searchParams] = useSearchParams();
  const selectedPerson = searchParams.get("person") ?? "";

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

  const [filters, dispatch] = useReducer(
    filterReducer,
    initialFilters(selectedPerson),
  );

  const [selectedEvidence, setSelectedEvidence] = useState<
    Evidence | undefined
  >(undefined);

  const types = [...new Set(timeline.map((event) => event.type))];

  return (
    <MultiLoadable
      loadings={[
        peopleLoading,
        timelineLoading,
        locationsLoading,
        evidenceLoading,
      ]}
      errorMessages={[
        peopleError,
        timelineError,
        locationsError,
        evidenceError,
      ]}
    >
      <PageSection title="Investigation Timeline">
        <TimelineToolbar
          people={people}
          locations={locations}
          types={types}
          filters={filters}
          filterDispatch={dispatch}
        />
        <TimelineList
          events={timeline}
          locations={locations}
          filters={filters}
          selectEvidence={(evidenceId) =>
            setSelectedEvidence(getObjectById(evidence, evidenceId))
          }
        />
        {selectedEvidence ? (
          <TimelineEvidenceModal
            selectedEvidence={selectedEvidence}
            clearSelectedEvidence={() => setSelectedEvidence(undefined)}
          />
        ) : (
          ""
        )}
      </PageSection>
    </MultiLoadable>
  );
}

// --------------------------- Settings Reducer ----------------------------------
export type FilterState = {
  sortTimeline: string;
  filterPerson: string;
  filterLocation: string;
  filterType: string;
};

export type FilterAction =
  | { type: "sortTimelineChanged"; sortTimeline: string }
  | { type: "filterPersonChanged"; filterPerson: string }
  | { type: "filterLocationChanged"; filterLocation: string }
  | { type: "filterTypeChanged"; filterType: string };

export function initialFilters(selectedPerson: string): FilterState {
  return {
    sortTimeline: "asc",
    filterPerson: selectedPerson ?? "",
    filterLocation: "",
    filterType: "",
  };
}

function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case "sortTimelineChanged":
      return { ...state, sortTimeline: action.sortTimeline };
    case "filterPersonChanged":
      return { ...state, filterPerson: action.filterPerson };
    case "filterLocationChanged":
      return { ...state, filterLocation: action.filterLocation };
    case "filterTypeChanged":
      return { ...state, filterType: action.filterType };
  }
}
