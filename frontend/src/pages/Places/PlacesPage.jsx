import { useEffect, useState } from "react";
import { getAllPlaces } from "../../services/placeService.js";
import PlaceCard from "../../components/PlaceCard";
import "./PlacesPage.css";

function extractPlacesArray(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.places)) return payload.places;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function PlacesPage() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllPlaces()
      .then((response) => {
        setPlaces(extractPlacesArray(response?.data));
      })
      .catch((error) => {
        console.error("Error fetching places:", error);
        setPlaces([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const safePlaces = Array.isArray(places) ? places : [];

  return (
    <main className="places-page">
      {loading ? (
        <p>Loading places...</p>
      ) : safePlaces.length === 0 ? (
        <p>No places found.</p>
      ) : (
        <div className="places-grid">
          {safePlaces.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      )}
    </main>
  );
}

export default PlacesPage;