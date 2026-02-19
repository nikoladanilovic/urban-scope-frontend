import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // e.g. https://localhost:5001
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function login(email, password) {
  const res = await api.post("/auth/login", { email, password });
  localStorage.setItem("token", res.data.token); // adjust to your response shape
  return res.data.email;
}

export async function getEvents() {
  const res = await api.get("/events"); // or /events/all etc.
  return res.data;
}