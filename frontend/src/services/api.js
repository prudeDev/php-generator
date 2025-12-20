/**
 * Servicio API para comunicarse con el backend.
 */

import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 segundos
});

/**
 * Obtiene la lista de editoriales disponibles
 */
export const obtenerEditoriales = async () => {
  try {
    const response = await api.get("/api/editoriales");
    return response.data;
  } catch (error) {
    console.error("Error al obtener editoriales:", error);
    throw new Error(
      error.response?.data?.detail || "Error al conectar con el servidor"
    );
  }
};

/**
 * Genera un archivo PHP con los datos proporcionados
 */
export const generarArchivoPHP = async (datos) => {
  try {
    const response = await api.post("/api/generate", datos);
    return response.data;
  } catch (error) {
    console.error("Error al generar archivo:", error);
    const errorMsg = error.response?.data?.detail || "Error al generar archivo";
    throw new Error(errorMsg);
  }
};

/**
 * Verifica el estado del servidor
 */
export const verificarServidor = async () => {
  try {
    const response = await api.get("/health");
    return response.data;
  } catch (error) {
    console.error("Error al verificar servidor:", error);
    throw new Error("No se pudo conectar con el servidor");
  }
};

export default api;
