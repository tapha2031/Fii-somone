import axios from "axios";

const AUTH_API_URL = "http://localhost:5050/api/auth";

export const registerUser = (data) => {
  return axios.post(`${AUTH_API_URL}/register`, data);
};

export const loginUser = (data) => {
  return axios.post(`${AUTH_API_URL}/login`, data);
};

export const getCurrentUser = (token) => {
  return axios.get(`${AUTH_API_URL}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
