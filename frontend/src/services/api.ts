import axios from "axios";

const API_URL = "http://192.168.1.137:8080";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

export const login = (username: string, password: string) =>
  api.post("/auth/login", { username, password });

export const getVendeurs = () => api.get("/vendeurs");
export const searchVendeurs = (nom: string) => api.get(`/vendeurs/search?nom=${nom}`);

// Filtre combiné
export const filterVendeurs = (params: {
  nom?: string;
  type?: string;
  statut?: boolean;
  idEmplacement?: number;
}) => {
  const query = new URLSearchParams();
  if (params.nom) query.append("nom", params.nom);
  if (params.type) query.append("type", params.type);
  if (params.statut !== undefined) query.append("statut", String(params.statut));
  if (params.idEmplacement) query.append("idEmplacement", String(params.idEmplacement));
  return api.get(`/vendeurs/filter?${query.toString()}`);
};

export const getVendeurById = (id: string) => api.get(`/vendeurs/${id}`);
export const createVendeur = (data: any) => api.post("/vendeurs", data);
export const updateVendeur = (id: string, data: any) => api.put(`/vendeurs/${id}`, data);
export const deleteVendeur = (id: string) => api.delete(`/vendeurs/${id}`);
export const getStats = () => api.get("/vendeurs/stats");

export const getEmplacements = () => api.get("/emplacements");
export const createEmplacement = (data: any) => api.post("/emplacements", data);
export const updateEmplacement = (id: string, data: any) => api.put(`/emplacements/${id}`, data);
export const checkEmplacementUsage = (id: string) => api.get(`/emplacements/${id}/usage`);
export const deleteEmplacement = (id: string) => api.delete(`/emplacements/${id}`);

export const getUtilisateurs = () => api.get("/utilisateurs");
export const createUtilisateur = (data: any) => api.post("/utilisateurs", data);
export const changePassword = (id: string, newPassword: string) =>
  api.put(`/utilisateurs/${id}/password`, { newPassword });
export const deleteUtilisateur = (id: string) => api.delete(`/utilisateurs/${id}`);

export default api;