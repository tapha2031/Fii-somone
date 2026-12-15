import { Link } from "react-router-dom";
import "./PlaceCard.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5050";

function PlaceCard({ place, onEdit, onDelete }) {
  const imageSrc = place.image_url?.startsWith("/uploads/")
    ? `${API_BASE}${place.image_url}`
    : place.image_url;

  return (
    <article className="place-card">
      <Link to={`/places/${place.id}`} className="place-card-link">
        <div className="place-image-wrap">
          {imageSrc && (
            <img
              src={imageSrc}
              alt={place.name}
              className="place-image"
            />
          )}

          <div className="place-overlay"></div>

          {place.category && (
            <span className="place-category">
              {place.category}
            </span>
          )}

          {Number(place.rating_count) > 0 && (
            <span
              className="place-rating-badge"
              aria-label={`Note ${place.average_rating} sur 5`}
            >
              ★ {Number(place.average_rating).toFixed(1)} ({place.rating_count})
            </span>
          )}

          <h3 className="place-title">
            {place.name}
          </h3>
        </div>
      </Link>

      {(onEdit || onDelete) && (
        <div className="place-admin-actions">
          {onEdit && (
            <button onClick={() => onEdit(place)}>
              Edit
            </button>
          )}

          {onDelete && (
            <button onClick={() => onDelete(place.id)}>
              Delete
            </button>
          )}
        </div>
      )}
    </article>
  );
}

export default PlaceCard;