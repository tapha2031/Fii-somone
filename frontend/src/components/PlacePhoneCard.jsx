import "./PlacePhoneCard.css";

function PlacePhoneCard({ place }) {
  return (
    <div className="place-phone-card">
      <div>
        <p className="phone-card-category">{place.category || "Place"}</p>
        <h3>{place.name}</h3>
      </div>

      {place.phone ? (
        <a href={`tel:${place.phone}`} className="phone-card-number">
          {place.phone}
        </a>
      ) : (
        <p className="phone-card-empty">No phone number</p>
      )}
    </div>
  );
}

export default PlacePhoneCard;