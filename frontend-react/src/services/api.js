import axios from 'axios';

export const CLAVE_TOKEN = 'sonidovivo_token';

export class ApiError extends Error {
  constructor(mensaje, status, detalles) {
    super(mensaje);
    this.name = 'ApiError';
    this.status = status;
    this.detalles = detalles;
  }
}

export function leerToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(CLAVE_TOKEN);
}

export function guardarToken(token) {
  if (typeof window === 'undefined') return;
  if (token) window.localStorage.setItem(CLAVE_TOKEN, token);
  else window.localStorage.removeItem(CLAVE_TOKEN);
}

export function borrarToken() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(CLAVE_TOKEN);
}

export const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/+$/, ''),
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = leerToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status ?? 0;
    const datos = error.response?.data;

    if (status === 401 && leerToken() && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('sonidovivo:sesion-expirada'));
    }

    throw new ApiError(
      typeof datos?.error === 'string' ? datos.error : error.message || `No fue posible completar la operación (HTTP ${status}).`,
      status,
      datos?.errores
    );
  }
);

export async function apiFetch(ruta, { method = 'GET', body, auth = true, headers = {} } = {}) {
  const response = await api.request({
    url: ruta,
    method,
    data: body,
    headers,
  });

  if (!auth && !leerToken()) {
    // Mantiene compatibilidad con llamadas públicas cuando no hay token.
  }

  return response.data;
}
