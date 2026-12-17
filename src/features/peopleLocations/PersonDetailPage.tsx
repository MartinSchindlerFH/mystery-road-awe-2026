import { Link, useParams } from "react-router";
import { StatusBadge } from "../../components/Badge.jsx";
import { PageSection } from "../../components/PageSection.jsx";
import { NotFoundPage } from "../../shell/NotFoundPage.jsx";
import { PersonCard } from "./PersonCard.jsx";
import { fetchEvidence, fetchPeople } from "../../../js/data";
import { MultiLoadable } from "../../components/Loadable";

export function PersonDetailPage() {
  const { personId } = useParams<"personId">();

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

  const person = people.find((p) => p.id === personId);
  if (!person) return <NotFoundPage />;

  const related = evidence.filter((ev) => ev.personIds.includes(person.id));

  return (
    <MultiLoadable
      loadings={[peopleLoading, evidenceLoading]}
      errorMessages={[peopleError, evidenceError]}
    >
      <PageSection title={person.name}>
        <p>
          <Link to="/team/people">Back to all people</Link> -{" "}
          <Link to={"/timeline?person=" + person.id}>Timeline events</Link>
        </p>
        <PersonCard person={person} />
        <h3>Related evidence</h3>
        {related.length === 0 ? (
          <p>No evidence mentions this person.</p>
        ) : (
          <ul>
            {related.map((ev) => (
              <li key={ev.id}>
                <strong>{ev.id}</strong> - {ev.title}{" "}
                <StatusBadge status={ev.status} />
              </li>
            ))}
          </ul>
        )}
      </PageSection>
    </MultiLoadable>
  );
}
