import "./PlaceForm.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5050";

function PlaceForm({
  formData,
  editingPlaceId,
  onChange,
  onFileChange,
  imagePreview,
  onSubmit,
  isSaving,
  onCancelEdit,
}) {
  const existingImageSrc = formData.image_url?.startsWith("/uploads/")
    ? `${API_BASE}${formData.image_url}`
    : formData.image_url;

  const previewSrc = imagePreview || existingImageSrc;

  return (
    <form className="place-form" onSubmit={onSubmit}>
      <h3>{editingPlaceId ? "Edit place" : "Add new place"}</h3>

      <input
        type="text"
        name="name"
        placeholder="Place name"
        value={formData.name}
        onChange={onChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={onChange}
        required
      />

      <input
        type="text"
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={onChange}
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={onChange}
      />

      <label className="place-file-label">
        <span>Place photo (.jpg, .png, .webp)</span>
        <input
          type="file"
          name="image"
          accept="image/jpeg,image/png,image/webp"
          onChange={onFileChange}
          required={!editingPlaceId && !formData.image_url}
        />
      </label>

      {previewSrc && (
        <img
          src={previewSrc}
          alt="Place preview"
          className="place-form-preview"
        />
      )}

      <input
        type="text"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={onChange}
      />

      <input
        type="text"
        name="opening_hours"
        placeholder="Opening hours"
        value={formData.opening_hours}
        onChange={onChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Number"
        value={formData.phone}
        onChange={onChange}
      />

      <button type="submit" disabled={isSaving}>
        {isSaving ? "Saving..." : editingPlaceId ? "Update place" : "Add place"}
      </button>

      {editingPlaceId && (
        <button
          type="button"
          onClick={onCancelEdit}
          className="cancel-edit-button"
        >
          Cancel edit
        </button>
      )}
    </form>
  );
}

export default PlaceForm;