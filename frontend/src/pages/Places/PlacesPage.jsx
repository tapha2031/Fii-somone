import { useEffect, useState } from "react";
import { getAllPlaces } from "../../services/placeService";
import PlaceCard from "../../components/PlaceCard";
import "./PlacesPage.css";

function PlacesPage() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    getAllPlaces()
      .then((response) => {
        setPlaces(response.data);
      })
      .catch((error) => {
        console.error("Error fetching places:", error);
      });
  }, []);

  return (
    <main className="places-page">

      {/* Hero */}
      <section className="places-hero">

        <p className="section-eyebrow">
          Explorer Somone
        </p>

        <h1>
          Des lieux qui racontent Somone.
        </h1>

        <p>
          Entre lagune, océan et nature, découvrez les endroits
          qui donnent son identité à Somone.
        </p>

      </section>



      {/* Places */}
      <section className="places-content">

        <div className="places-header">

          <h2>
            Tous les lieux
          </h2>

          <p>
            Explorez les expériences naturelles et culturelles de Somone.
          </p>

        </div>


        {places.length === 0 ? (

          <p>
            Aucun lieu trouvé.
          </p>

        ) : (

          <div className="places-grid">

            {places.map((place) => (

              <PlaceCard
                key={place.id}
                place={place}
              />

            ))}

          </div>

        )}

      </section>


    </main>
  );
}

export default PlacesPage;