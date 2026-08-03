import axios from "axios";

const API_URL = "http://192.168.1.137:8080"; // remplace par ton IP locale

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

export const login = (username: string, password: string) =>
  api.post("/auth/login", { username, password });

export const getVendeurs = () => api.get("/vendeurs");
export const searchVendeurs = (nom: string) =>
  api.get(`/vendeurs/search?nom=${nom}`);
export const getVendeurById = (id: string) => api.get(`/vendeurs/${id}`);
export const createVendeur = (data: any) => api.post("/vendeurs", data);
export const updateVendeur = (id: string, data: any) =>
  api.put(`/vendeurs/${id}`, data);
export const deleteVendeur = (id: string) => api.delete(`/vendeurs/${id}`);
export const getStats = () => api.get("/vendeurs/stats");

export default api;