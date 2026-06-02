import { logout } from "@/services/auth/logout";
import { getToken } from "@/services/auth/token";
import axios, { AxiosError } from "axios";

const BASE_URL =
  process.env.EXPO_PUBLIC_BACKEND_URL ??
  "https://todo-app-3777108061.us-central1.run.app";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const status = error.response?.status;

    if (status === 401) {
      await logout();
    }

    const err = new Error(buildMessage(status)) as Error & { status?: number };
    err.status = status;
    return Promise.reject(err);
  },
);

function buildMessage(status?: number): string {
  switch (status) {
    case 401:
      return "Tu sesión expiró. Inicia sesión de nuevo.";
    case 403:
      return "No tienes permiso para hacer esto.";
    case 404:
      return "No encontramos lo que buscabas.";
    case 500:
      return "Error del servidor. Intenta de nuevo en un momento.";
    default:
      return "No pudimos conectar. Revisa tu internet e intenta de nuevo.";
  }
}

export default api;
