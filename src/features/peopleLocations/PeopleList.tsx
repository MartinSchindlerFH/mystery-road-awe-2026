import { Link } from "react-router";
import type { Person } from "../../../js/types";
import { PersonCard } from "./PersonCard.jsx";
import { fetchEvidence, fetchPeople } from "../../../js/data";
import { MultiLoadable } from "../../components/Loadable";

export function PeopleList() {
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

  let entries: PersonEntry[] = [];
  if (people && evidence)
    entries = people.map((person) => ({
      person,
      evidenceCount: evidence.filter((ev) => ev.personIds.includes(person.id))
        .length,
    }));

  return (
    <MultiLoadable
      loadings={[peopleLoading, evidenceLoading]}
      errorMessages={[peopleError, evidenceError]}
    >
      <div className="people-grid">
        {entries.map(({ person, evidenceCount }) => (
          <PersonCard key={person.id} person={person}>
            <p>
              {evidenceCount} related evidence item
              {evidenceCount === 1 ? "" : "s"} -{" "}
              <Link
                to={"/team/people/" + person.id}
                className="evidence-count-link"
              >
                view
              </Link>
            </p>
          </PersonCard>
        ))}
      </div>
    </MultiLoadable>
  );
}

type PersonEntry = {
  person: Person;
  evidenceCount: number;
};
