import { useEffect, useState } from "react";
import {
  CaseData,
  CaseLocation,
  Evidence,
  Person,
  TimelineEvent,
} from "./types";

const BASE_API_URL = "http://localhost:3000";

export function fetchCase() {
  // An empty object is required, or React throws an error when attempting to
  // create a template that includes the information that it may be undefined, even though
  // it is only rendered when it is fully loaded
  return useFetch<CaseData>(`${BASE_API_URL}/case`, {
    caseId: "",
    title: "",
    subtitle: "",
    status: "",
    opened: "",
    summary: "",
    location: "",
    leadInvestigator: "",
    notes: "",
  });
}

export function fetchEvidence() {
  return useFetch<Evidence[]>(`${BASE_API_URL}/evidence`, []);
}

export function fetchLocations() {
  return useFetch<CaseLocation[]>(`${BASE_API_URL}/locations`, []);
}

export function fetchPeople() {
  return useFetch<Person[]>(`${BASE_API_URL}/people`, []);
}

export function fetchTimeline() {
  return useFetch<TimelineEvent[]>(`${BASE_API_URL}/timeline`, []);
}

// Explaination: https://dev.to/davidecannerozzi/handling-http-requests-in-react-with-abortcontroller-53jn
const useFetch = <T>(url: string, defaultData: T) => {
  const [data, setData] = useState<T>(defaultData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    // useEffect does not allow an async callback, but we need await twice
    // This trick bundles the entire flow into a single Promise
    const fetchData = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        const data = await response.json();
        setData(data);
      } catch (error) {
        if (error instanceof Error) {
          // Ignore AbortError (caused by cancelled request)
          if (error.name == "AbortError") return;
          setError(`Unable to load ${url}: ${error.message}`);
        } else {
          setError("Unknown error;");
        }
      } finally {
        // No matter if there is an error or data was fetched, loading is complete
        setLoading(false);
      }
    };

    // await is deliberately skipped, useEffect deals with the resolving promise
    fetchData();

    // This cleanup function both ensures that the request is cancelled if React
    // unmounts the component, and prevents race conditions since the cleanup function
    // of a previous instance is called before the next effect is triggered
    return () => controller.abort();
  }, []);
  // The app does not support the scenario that any of the loaded data changes.
  // Therefore, there is no dynamic data that the effect is dependent on.

  return { data, loading, error };
};
