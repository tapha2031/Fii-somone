import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5050";
const API_URL = `${API_BASE}/api/places`;

const authHeaders = (token) =>
  token ? { Authorization: `Bearer ${token}` } : {};

const adminAuthHeaders = () => {
  const token = localStorage.getItem("adminToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getAllPlaces = () => {
  return axios.get(API_URL);
};

export const createPlace = (placeData) => {
  return axios.post(API_URL, placeData, {
    headers: adminAuthHeaders(),
  });
};

export const updatePlace = (id, placeData) => {
  return axios.put(`${API_URL}/${id}`, placeData, {
    headers: adminAuthHeaders(),
  });
};

export const deletePlace = (id) => {
  return axios.delete(`${API_URL}/${id}`, {
    headers: adminAuthHeaders(),
  });
};

export const getPlaceById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

export const getPlaceRatings = (id, token) => {
  return axios.get(`${API_URL}/${id}/ratings`, {
    headers: authHeaders(token),
  });
};

export const submitPlaceRating = (id, ratingData, token) => {
  return axios.post(`${API_URL}/${id}/ratings`, ratingData, {
    headers: authHeaders(token),
  });
};

export const deletePlaceRating = (id, token) => {
  return axios.delete(`${API_URL}/${id}/ratings`, {
    headers: authHeaders(token),
  });
};