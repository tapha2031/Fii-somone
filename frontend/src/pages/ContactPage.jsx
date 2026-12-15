import { useEffect, useState } from "react";
import { getAllPlaces } from "../services/placeService";
import PlacePhoneCard from "../components/PlacePhoneCard";
import "./ContactPage.css";

function ContactPage() {
  const [places, setPlaces] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getAllPlaces()
      .then((response) => {
        setPlaces(response.data);
      })
      .catch((error) => {
        console.error("Error fetching place contacts:", error);
      });
  }, []);

  const filteredPlaces = places.filter((place) => {
    const searchText = searchTerm.toLowerCase();

    return (
      place.name?.toLowerCase().includes(searchText) ||
      place.category?.toLowerCase().includes(searchText) ||
      place.phone?.toLowerCase().includes(searchText)
    );
  });

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p className="contact-eyebrow">Contact</p>

        <h1>Plan your visit to Somone.</h1>

        <p>
          Find useful contact numbers for places, activities, and local
          experiences around Somone.
        </p>
      </section>

      <section className="phone-list-section">
        <div className="phone-list-header">
          <p className="contact-eyebrow">Place contacts</p>
          <h2>Useful numbers.</h2>
        </div>

        <input
          type="text"
          className="contact-search-input"
          placeholder="Search by place, category, or phone number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {filteredPlaces.length === 0 ? (
          <p className="contact-empty">No matching place found.</p>
        ) : (
          <div className="phone-list">
            {filteredPlaces.map((place) => (
              <PlacePhoneCard key={place.id} place={place} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default ContactPage;