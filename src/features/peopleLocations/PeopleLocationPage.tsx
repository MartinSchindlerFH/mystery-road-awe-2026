import { LocationList } from "./LocationList.jsx";
import { PageSection } from "../../components/PageSection.jsx";
import { TabLink } from "./TabLink.jsx";
import { PeopleList } from "./PeopleList";

type PeopleTab = "people" | "locations";

type PeopleLocationPageProps = {
  tab: PeopleTab;
};

export function PeopleLocationPage({ tab }: PeopleLocationPageProps) {
  return (
    <PageSection title="People & Locations">
      <div className="tab-bar">
        <TabLink to="/team/people" label="People" />
        <TabLink to="/team/locations" label="Locations" />
      </div>
      {tab === "people" ? <PeopleList /> : <LocationList />}
    </PageSection>
  );
}
