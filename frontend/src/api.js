import axios from "axios";

// Lee la variable de entorno; si no existe usa la URL relativa (proxy de Vite en dev)
const BASE_URL = import.meta.env.VITE_API_URL || "";

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: { "Content-Type": "application/json" },
});

export const contactosService = {
  getAll:  ()         => api.get("/contactos"),
  getById: (id)       => api.get(`/contactos/${id}`),
  create:  (data)     => api.post("/contactos", data),
  update:  (id, data) => api.put(`/contactos/${id}`, data),
  delete:  (id)       => api.delete(`/contactos/${id}`),
};
