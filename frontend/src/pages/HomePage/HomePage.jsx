import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllPlaces } from "../../services/placeService.js";
import PlaceCard from "../../components/PlaceCard";
import "./HomePage.css";

const heroImages = [
  "/images/lagoon-somone.jpg",
  "/images/somone-boats.jpg",
  "/images/somone_quad.jpg",
];

function extractPlacesArray(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.places)) return payload.places;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function HomePage() {
  const [places, setPlaces] = useState([]);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  useEffect(() => {
    getAllPlaces()
      .then((response) => {
        setPlaces(extractPlacesArray(response?.data));
      })
      .catch((error) => {
        console.error("Error fetching places:", error);
        setPlaces([]);
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((previousIndex) =>
        previousIndex === heroImages.length - 1 ? 0 : previousIndex + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const safePlaces = Array.isArray(places) ? places : [];
  const mainFeaturedPlaces = safePlaces.slice(0, 2);
  const carouselPlaces = safePlaces.slice(2);

  return (
    <main className="home-page">
      <section className="hero-banner">
        {heroImages.map((image, index) => (
          <img
            key={image}
            src={image}
            alt="Somone coastal landscape"
            className={
              index === currentHeroIndex
                ? "hero-banner-image active"
                : "hero-banner-image"
            }
          />
        ))}

        <div className="hero-overlay"></div>

        <div className="hero-banner-content">
          <p className="hero-eyebrow">Somone, Senegal</p>

          <h1>Where the lagoon meets the ocean.</h1>

          <p>
            Discover Somone through its beaches, mangroves, sunsets, and local
            experiences.
          </p>

          <Link to="/places" className="hero-button">
            Discover more
          </Link>
        </div>

        <div className="hero-dots">
          {heroImages.map((image, index) => (
            <button
              key={image}
              className={index === currentHeroIndex ? "hero-dot active" : "hero-dot"}
              onClick={() => setCurrentHeroIndex(index)}
              aria-label={`Show hero image ${index + 1}`}
            ></button>
          ))}
        </div>
      </section>

      <section className="identity-section" id="about">
        <h2>L'identité de Somone</h2>

        <div className="identity-grid">
          <div className="identity-card">
            <h3>Nature</h3>
            <p>La lagune, les mangroves et l'océan au cœur de Somone.</p>
          </div>

          <div className="identity-card">
            <h3>Découverte</h3>
            <p>Explorez les paysages et les trésors cachés.</p>
          </div>

          <div className="identity-card">
            <h3>Sérénité</h3>
            <p>Un lieu pour ralentir et profiter de la nature.</p>
          </div>
        </div>
      </section>

      <section className="explore-section">
        <div className="explore-header">
          <p className="section-eyebrow">Découverte</p>
          <h2>Lieux à découvrir</h2>
        </div>

        <div className="explore-grid">
          <article className="explore-card">
            <div className="explore-card-image-wrap">
              <img
                src="/images/lagoon-somone.jpg"
                alt="Lagune de Somone"
                className="explore-card-image"
              />
            </div>
            <div className="explore-card-content">
              <span className="explore-index">01</span>
              <h3>Lagune de Somone</h3>
              <p>Un espace naturel entre mangroves et océan.</p>
            </div>
          </article>

          <article className="explore-card">
            <div className="explore-card-image-wrap">
              <img
                src="/images/somone-beach.jpg"
                alt="Plages de Somone"
                className="explore-card-image"
              />
            </div>
            <div className="explore-card-content">
              <span className="explore-index">02</span>
              <h3>Plages de Somone</h3>
              <p>Des moments calmes au bord de l'eau.</p>
            </div>
          </article>

          <article className="explore-card">
            <div className="explore-card-image-wrap">
              <img
                src="/images/somone-mangrove.jpg"
                alt="Mangroves de Somone"
                className="explore-card-image"
              />
            </div>
            <div className="explore-card-content">
              <span className="explore-index">03</span>
              <h3>Mangroves</h3>
              <p>Découvrez la richesse naturelle de Somone.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="featured-places-section">
        <div className="section-header">
          <p className="section-eyebrow">Explorer Somone</p>
          <h2>Des lieux qui racontent Somone.</h2>
          <p>
            Découvrez les endroits qui façonnent l'identité de Somone, entre
            lagune, océan et nature.
          </p>
        </div>

        {safePlaces.length === 0 ? (
          <p>No places found.</p>
        ) : (
          <>
            <div className="main-featured-grid">
              {mainFeaturedPlaces.map((place) => (
                <div className="main-featured-card" key={place.id}>
                  <PlaceCard place={place} />
                </div>
              ))}
            </div>

            {carouselPlaces.length > 0 && (
              <div className="places-carousel-section">
                <div className="carousel-header">
                  <p className="section-eyebrow">More experiences</p>
                  <h2>Continue exploring.</h2>
                </div>

                <div className="horizontal-places">
                  {carouselPlaces.map((place) => (
                    <div className="horizontal-place-card" key={place.id}>
                      <PlaceCard place={place} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>

      <section className="stories-section" id="stories">
        <h2>Histoires de Somone</h2>

        <div className="stories-grid">
          <div className="story-card">
            <h3>L'histoire de la lagune de Somone</h3>
            <p>Un écosystème unique entre terre et mer.</p>
          </div>

          <div className="story-card">
            <h3>La richesse des mangroves</h3>
            <p>Découvrez pourquoi cet environnement est précieux.</p>
          </div>

          <div className="story-card">
            <h3>Le rythme de vie à Somone</h3>
            <p>Entre culture locale, nature et moments simples.</p>
          </div>
        </div>
      </section>

      <section className="nature">
        <h2>Protéger la nature de Somone</h2>
        <p>
          La lagune, les mangroves et l'océan font partie de l'identité de
          Somone. Découvrir ce lieu, c'est aussi comprendre l'importance de le
          préserver.
        </p>
      </section>

      <section className="cta-section">
        <h2>Prêt à découvrir Somone ?</h2>
        <p>
          Explorez un lieu où la nature, l'aventure et la sérénité se
          rencontrent.
        </p>
        <button>Explorer Somone</button>
      </section>
    </main>
  );
}

export default HomePage;