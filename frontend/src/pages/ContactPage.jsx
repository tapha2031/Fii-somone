import { useEffect, useState } from "react";
import { getAllPlaces } from "../../services/placeService.js";
import "./ContactPage.css";

function extractPlacesArray(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.places)) return payload.places;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function ContactPage() {
  const [places, setPlaces] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllPlaces()
      .then((response) => {
        setPlaces(extractPlacesArray(response?.data));
      })
      .catch((error) => {
        console.error("Error fetching places for contact directory:", error);
        setPlaces([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const safePlaces = Array.isArray(places) ? places : [];
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPlaces = safePlaces.filter((place) => {
    if (!normalizedQuery) return true;
    const name = String(place?.name ?? "").toLowerCase();
    const category = String(place?.category ?? "").toLowerCase();
    const phone = String(place?.phone ?? "").toLowerCase();
    const location = String(place?.location ?? "").toLowerCase();

    return (
      name.includes(normalizedQuery) ||
      category.includes(normalizedQuery) ||
      phone.includes(normalizedQuery) ||
      location.includes(normalizedQuery)
    );
  });

  return (
    <main className="contact-page">
      <input
        type="text"
        className="contact-search-input"
        placeholder="Rechercher un lieu, une catégorie ou un téléphone..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {loading ? (
        <p>Loading contacts...</p>
      ) : filteredPlaces.length === 0 ? (
        <p>No matching places found.</p>
      ) : (
        <div className="contact-list">
          {filteredPlaces.map((place) => (
            <div className="contact-card" key={place.id}>
              <h3>{place.name}</h3>
              {place.category && <p>{place.category}</p>}
              {place.location && <p>{place.location}</p>}
              {place.phone && <p>{place.phone}</p>}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default ContactPage;