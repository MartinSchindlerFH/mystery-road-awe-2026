import { LocationCard } from "./LocationCard.jsx";
import { fetchLocations } from "../../../js/data";
import { Loadable } from "../../components/Loadable";

export function LocationList() {
  const { data: locations, loading, error } = fetchLocations();

  return (
    <Loadable loading={loading} errorMessage={error}>
      <div className="locations-grid">
        {locations.map((location) => (
          <LocationCard key={location.id} location={location} />
        ))}
      </div>
    </Loadable>
  );
}
