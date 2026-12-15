import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  deletePlaceRating,
  getPlaceById,
  getPlaceRatings,
  submitPlaceRating,
} from "../services/placeService";
import { useAuth } from "../context/authContextValue";
import "./PlaceDetailsPage.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5050";

function StarDisplay({ value }) {
  return (
    <span className="stars-display" aria-label={`${value} sur 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= value ? "star-filled" : "star-empty"}
        >
          ★
        </span>
      ))}
    </span>
  );
}

function PlaceDetailsPage() {
  const { id } = useParams();
  const { user, token, isAuthenticated } = useAuth();

  const [place, setPlace] = useState(null);
  const [loadedPlaceId, setLoadedPlaceId] = useState(null);
  const isLoading = loadedPlaceId !== id;

  const [ratingsSummary, setRatingsSummary] = useState({
    average_rating: null,
    rating_count: 0,
    user_rating: null,
    ratings: [],
  });
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [ratingStatus, setRatingStatus] = useState({ type: "", message: "" });
  const [savingRating, setSavingRating] = useState(false);

  useEffect(() => {
    let active = true;
    getPlaceById(id)
      .then((response) => {
        if (active) setPlace(response.data);
      })
      .catch((error) => {
        console.error("Error fetching place details:", error);
      })
      .finally(() => {
        if (active) setLoadedPlaceId(id);
      });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    getPlaceRatings(id, token)
      .then((response) => {
        const data = response.data;
        setRatingsSummary(data);
        if (data.user_rating) {
          setSelectedRating(data.user_rating.rating);
          setComment(data.user_rating.comment || "");
        } else {
          setSelectedRating(0);
          setComment("");
        }
      })
      .catch((error) => {
        console.error("Error fetching place ratings:", error);
      });
  }, [id, token]);

  const applyRatingsResponse = (data) => {
    setRatingsSummary({
      average_rating: data.average_rating,
      rating_count: data.rating_count,
      user_rating: data.user_rating,
      ratings: data.ratings,
    });
    if (data.user_rating) {
      setSelectedRating(data.user_rating.rating);
      setComment(data.user_rating.comment || "");
    } else {
      setSelectedRating(0);
      setComment("");
    }
  };

  const handleRatingSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRating) {
      setRatingStatus({
        type: "error",
        message: "Veuillez sélectionner une note entre 1 et 5 étoiles.",
      });
      return;
    }

    setSavingRating(true);
    setRatingStatus({ type: "", message: "" });

    try {
      const res = await submitPlaceRating(
        id,
        { rating: selectedRating, comment },
        token
      );
      applyRatingsResponse(res.data);
      setRatingStatus({
        type: "success",
        message: "Votre avis a bien été enregistré.",
      });
    } catch (err) {
      setRatingStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          "Impossible d'enregistrer votre avis.",
      });
    } finally {
      setSavingRating(false);
    }
  };

  const handleDeleteRating = async () => {
    setSavingRating(true);
    setRatingStatus({ type: "", message: "" });

    try {
      const res = await deletePlaceRating(id, token);
      applyRatingsResponse(res.data);
      setRatingStatus({
        type: "success",
        message: "Votre avis a été supprimé.",
      });
    } catch (err) {
      setRatingStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          "Impossible de supprimer votre avis.",
      });
    } finally {
      setSavingRating(false);
    }
  };

  if (isLoading) {
    return (
      <main className="place-details-page">
        <p className="place-details-status">Loading place...</p>
      </main>
    );
  }

  if (!place) {
    return (
      <main className="place-details-page">
        <p className="place-details-status">Place not found.</p>
        <Link to="/places" className="details-back-link">
          Back to places
        </Link>
      </main>
    );
  }

  const imageSrc = place.image_url?.startsWith("/uploads/")
    ? `${API_BASE}${place.image_url}`
    : place.image_url;

  const activeStars = hoverRating || selectedRating;
  const redirectPath = encodeURIComponent(`/places/${id}`);

  return (
    <main className="place-details-page">
      <section className="place-details-hero">
        {imageSrc && (
          <img
            src={imageSrc}
            alt={place.name}
            className="place-details-image"
          />
        )}

        <div className="place-details-overlay"></div>

        <div className="place-details-title">
          <p className="place-details-category">
            {place.category || "Somone"}
            {ratingsSummary.rating_count > 0 && (
              <span className="hero-rating-pill">
                ★ {Number(ratingsSummary.average_rating).toFixed(1)} ·{" "}
                {ratingsSummary.rating_count} avis
              </span>
            )}
          </p>

          <h1>{place.name}</h1>
        </div>
      </section>

      <section className="place-details-content">
        <div className="place-story">
          <h2>Découvrir ce lieu</h2>
          <p>{place.description}</p>
        </div>

        <div className="place-details-info">
          <div className="details-info-row">
            <span>Location</span>
            <p>{place.location || "Somone"}</p>
          </div>

          <div className="details-info-row">
            <span>Horaires</span>
            <p>{place.opening_hours || "Disponible selon le lieu"}</p>
          </div>

          <div className="details-info-row">
            <span>Contact</span>
            {place.phone ? (
              <a href={`tel:${place.phone}`}>{place.phone}</a>
            ) : (
              <p>Non disponible</p>
            )}
          </div>

          <div className="details-info-row">
            <span>Note moyenne</span>
            <p>
              {ratingsSummary.rating_count > 0
                ? `★ ${Number(ratingsSummary.average_rating).toFixed(1)} / 5 (${ratingsSummary.rating_count} avis)`
                : "Aucun avis pour le moment"}
            </p>
          </div>
        </div>

        <Link to="/places" className="details-back-link">
          ← Retour aux découvertes
        </Link>
      </section>

      {/* Ratings & Reviews */}
      <section className="place-ratings-section">
        <div className="place-ratings-header">
          <div>
            <p className="ratings-eyebrow">Expérience visiteur</p>
            <h2>Avis &amp; Notes</h2>
          </div>
          {ratingsSummary.rating_count > 0 && (
            <div className="ratings-summary-box">
              <span className="ratings-big-score">
                {Number(ratingsSummary.average_rating).toFixed(1)}
              </span>
              <div>
                <StarDisplay value={Math.round(ratingsSummary.average_rating)} />
                <p className="ratings-total-count">
                  Basé sur {ratingsSummary.rating_count} avis
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="place-ratings-grid">
          {/* Rate Form / Auth Prompt */}
          <div className="rating-form-card">
            {isAuthenticated ? (
              <form onSubmit={handleRatingSubmit} className="rating-form">
                <h3>
                  {ratingsSummary.user_rating
                    ? `Modifier votre avis (${user.name})`
                    : `Noter ce lieu (${user.name})`}
                </h3>

                <div
                  className="star-picker"
                  role="radiogroup"
                  aria-label="Choisir une note de 1 à 5 étoiles"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn ${star <= activeStars ? "active" : ""}`}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setSelectedRating(star)}
                      aria-label={`${star} étoile${star > 1 ? "s" : ""}`}
                    >
                      ★
                    </button>
                  ))}
                  {selectedRating > 0 && (
                    <span className="star-picker-label">
                      {selectedRating} / 5
                    </span>
                  )}
                </div>

                <textarea
                  rows="3"
                  placeholder="Partagez votre expérience (facultatif)..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />

                {ratingStatus.message && (
                  <p
                    className={`rating-status ${
                      ratingStatus.type === "error" ? "error" : "success"
                    }`}
                  >
                    {ratingStatus.message}
                  </p>
                )}

                <div className="rating-form-actions">
                  <button
                    type="submit"
                    className="rating-submit-btn"
                    disabled={savingRating}
                  >
                    {savingRating
                      ? "Enregistrement..."
                      : ratingsSummary.user_rating
                      ? "Mettre à jour"
                      : "Publier mon avis"}
                  </button>

                  {ratingsSummary.user_rating && (
                    <button
                      type="button"
                      className="rating-delete-btn"
                      onClick={handleDeleteRating}
                      disabled={savingRating}
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              </form>
            ) : (
              <div className="rating-login-prompt">
                <h3>Vous avez visité ce lieu ?</h3>
                <p>
                  Connectez-vous ou créez un compte pour attribuer une note et
                  partager votre avis avec les voyageurs.
                </p>
                <div className="rating-prompt-actions">
                  <Link
                    to={`/login?redirect=${redirectPath}`}
                    className="rating-submit-btn"
                  >
                    Se connecter pour noter
                  </Link>
                  <Link
                    to={`/register?redirect=${redirectPath}`}
                    className="rating-secondary-btn"
                  >
                    Créer un compte
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Visitor Reviews List */}
          <div className="reviews-list">
            {ratingsSummary.ratings.length === 0 ? (
              <p className="reviews-empty">
                Soyez le premier à noter {place.name}.
              </p>
            ) : (
              ratingsSummary.ratings.map((item) => (
                <article key={item.id} className="review-item">
                  <div className="review-item-top">
                    <div>
                      <strong>{item.user_name}</strong>
                      <span className="review-date">
                        {new Date(item.updated_at || item.created_at).toLocaleDateString("fr-FR")}
                      </span>
                    </div>
                    <StarDisplay value={item.rating} />
                  </div>
                  {item.comment && <p className="review-comment">{item.comment}</p>}
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default PlaceDetailsPage;