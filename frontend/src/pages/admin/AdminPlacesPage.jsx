import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getAllPlaces,
  createPlace,
  updatePlace,
  deletePlace,
} from "../../services/placeService";

import PlaceCard from "../../components/PlaceCard";
import PlaceForm from "../../components/PlaceForm";

import "./AdminPlacesPage.css";

function AdminPlacesPage() {
  const navigate = useNavigate();
  const formSidebarRef = useRef(null);

  const [places, setPlaces] = useState([]);
  const [editingPlaceId, setEditingPlaceId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    location: "",
    category: "",
    image_url: "",
    price: "",
    opening_hours: "",
    phone: "",
  });

  const fetchPlaces = async () => {
    try {
      const response = await getAllPlaces();
      setPlaces(response.data);
    } catch (error) {
      console.error("Error fetching places:", error);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      location: "",
      category: "",
      image_url: "",
      price: "",
      opening_hours: "",
      phone: "",
    });
    setEditingPlaceId(null);
    setImageFile(null);
    setImagePreview("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage("");

    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, value ?? "");
      });
      if (imageFile) {
        payload.append("image", imageFile);
      }

      if (editingPlaceId) {
        await updatePlace(editingPlaceId, payload);
        setMessage("Place updated successfully.");
      } else {
        await createPlace(payload);
        setMessage("Place added successfully.");
      }

      setMessageType("success");
      await fetchPlaces();
      resetForm();
    }  catch (error) {
      console.error("Error saving place:", error.response?.data || error);
      setMessage(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Something went wrong while saving the place."
      );
      setMessageType("error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this place?"
    );

    if (!confirmDelete) return;

    try {
      await deletePlace(id);
      setPlaces((currentPlaces) =>
        currentPlaces.filter((place) => place.id !== id)
      );
      if (editingPlaceId === id) {
        resetForm();
      }
      setMessage("Place deleted successfully.");
      setMessageType("success");
    } catch (error) {
      console.error("Error deleting place:", error);
      setMessage(
        error.response?.data?.message || "There was an error deleting place."
      );
      setMessageType("error");
    }
  };

  const handleEdit = (place) => {
    setEditingPlaceId(place.id);
    setMessage("");
    setImageFile(null);
    setImagePreview("");

    setFormData({
      name: place.name || "",
      description: place.description || "",
      location: place.location || "",
      category: place.category || "",
      image_url: place.image_url || "",
      price: place.price || "",
      opening_hours: place.opening_hours || "",
      phone: place.phone || "",
    });

    if (window.innerWidth <= 1024) {
      formSidebarRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("fiisomone_token");
    localStorage.removeItem("fiisomone_user");
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="admin-places-page">
      <div className="admin-container">
        <header className="admin-header">
          <div className="admin-header-text">
            <p className="admin-eyebrow">Admin dashboard</p>
            <h1>Manage places</h1>
            <p>
              Add, update, and remove places that appear on the Fii-Somone
              website.
            </p>
          </div>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </header>

        <div className="admin-workspace">
          {/* LEFT STICKY SIDEBAR: FORM */}
          <aside className="admin-sidebar" ref={formSidebarRef}>
            <div className="admin-form-wrapper">
              <PlaceForm
                formData={formData}
                editingPlaceId={editingPlaceId}
                onChange={handleChange}
                onFileChange={handleFileChange}
                imagePreview={imagePreview}
                onSubmit={handleSubmit}
                isSaving={isSaving}
                onCancelEdit={resetForm}
              />

              {message && (
                <div className={`admin-message ${messageType}`} role="status">
                  {message}
                </div>
              )}
            </div>
          </aside>

          {/* RIGHT MAIN PANEL: PLACES GRID */}
          <section className="admin-places-section">
            <div className="admin-section-bar">
              <h2>Published places</h2>
              <span className="admin-count-badge">
                {places.length} {places.length === 1 ? "place" : "places"}
              </span>
            </div>

            {places.length === 0 ? (
              <p className="admin-empty-state">
                No places yet. Use the form on the left to add your first
                destination.
              </p>
            ) : (
              <div className="admin-places-grid">
                {places.map((place) => (
                  <PlaceCard
                    key={place.id}
                    place={place}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default AdminPlacesPage;