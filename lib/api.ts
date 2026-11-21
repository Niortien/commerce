import axios, { type AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";
import type { ApiErrorResponse, ApiResponse, AppError, PageMeta } from "@/types";
import { useAuthStore } from "@/stores/authStore";
import { getApiBaseUrl as getBaseUrl } from "@/lib/apiBase";

let isRefreshing = false;
let pendingRequests: Array<(token: string | null) => void> = [];

function notifyPendingRequests(token: string | null): void {
  pendingRequests.forEach((callback) => callback(token));
  pendingRequests = [];
}

function toAppError(error: AxiosError<ApiErrorResponse>): AppError {
  if (!error.response) {
    const isTimeout = error.code === "ECONNABORTED";
    return {
      code: 503,
      message: isTimeout
        ? "Le serveur met trop de temps à répondre. Réessaie dans quelques secondes."
        : "Connexion impossible. Vérifie ta connexion internet.",
      details: undefined,
      reseau: true,
    };
  }

  const payload = error.response.data as ApiErrorResponse | undefined;
  const statusCode = error.response.status || payload?.statusCode || 500;
  const errorCode = payload?.error?.code;
  const rawMessage = payload?.error?.message ?? payload?.message;
  const message = Array.isArray(rawMessage) ? rawMessage.join(" · ") : rawMessage;
  const details = payload?.error?.details ?? payload?.details ?? undefined;

  if (statusCode >= 500) {
    return {
      code: statusCode,
      errorCode,
      message: "Erreur serveur. Réessaie dans quelques secondes.",
      details,
    };
  }

  return {
    code: statusCode,
    errorCode,
    message: messageMetier(statusCode, message, details),
    details,
  };
}

/** Premier message de chaque champ refusé (erreurs de validation 422 : { champ: [messages] }). */
function messagesDeChamps(details: Record<string, unknown> | undefined): string[] {
  if (!details) return [];
  return Object.values(details).flatMap((valeur) =>
    Array.isArray(valeur) && typeof valeur[0] === "string" ? [valeur[0]] : []
  );
}

/** Message affichable pour chaque statut : jamais vide, et la raison précise du refus quand le backend la donne. */
function messageMetier(statusCode: number, message: string | undefined, details: Record<string, unknown> | undefined): string {
  if (statusCode === 422) {
    const champs = messagesDeChamps(details);
    if (champs.length > 0) {
      const generique = !message || message === "Données invalides.";
      return generique ? champs.join(" · ") : `${message} ${champs.join(" · ")}`;
    }
  }
  if (message) return message;

  switch (statusCode) {
    case 400:
      return "Demande invalide.";
    case 401:
      return "Session expirée. Reconnecte-toi.";
    case 403:
      return "Action non autorisée pour ce compte.";
    case 404:
      return "Élément introuvable : il a peut-être été supprimé.";
    case 409:
      return "Action impossible dans l'état actuel. Recharge la page et réessaie.";
    case 422:
      return "Données invalides.";
    default:
      return "Erreur inconnue.";
  }
}

/** La boutique de l'utilisateur est suspendue, expirée ou archivée (EnsureBoutiqueActive côté backend). */
export function estAccesBoutiqueRefuse(error: unknown): error is AppError {
  return (
    typeof error === "object" &&
    error !== null &&
    "errorCode" in error &&
    (error as AppError).errorCode === "BOUTIQUE_ACCESS_SUSPENDED"
  );
}

/** Message d'une erreur normalisée par toAppError, ou le texte de repli. */
export function messageErreur(error: unknown, repli: string): string {
  if (typeof error === "object" && error !== null && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim().length > 0) return message;
  }
  return repli;
}

export const api = axios.create({
  baseURL: `${getBaseUrl()}/api/v1`,
  headers: { "Content-Type": "application/json" },
  timeout: 15_000,
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().accessToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError<ApiErrorResponse>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    const statusCode = error.response?.status;

    // Consultation du Super Admin expirée : il retrouve sa propre session, sans se reconnecter.
    if (statusCode === 401 && useAuthStore.getState().consultation) {
      useAuthStore.getState().terminerConsultation();
      if (typeof window !== "undefined") {
        window.location.href = "/super-admin/boutiques";
      }
      return Promise.reject(toAppError(error));
    }

    if (statusCode === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pendingRequests.push((token) => {
            if (!token) {
              reject(error);
              return;
            }

            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(api(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        const refreshToken = useAuthStore.getState().refreshToken;

        if (!refreshToken) {
          throw error;
        }

        const refreshResponse = await axios.post<ApiResponse<{ accessToken: string }>>(
          `${getBaseUrl()}/api/v1/auth/refresh`,
          { refreshToken },
          { headers: { "Content-Type": "application/json" } }
        );

        const newAccessToken = refreshResponse.data.data.accessToken;
        useAuthStore.getState().setTokens(newAccessToken, refreshToken);
        notifyPendingRequests(newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        notifyPendingRequests(null);
        // Réseau coupé pendant le rafraîchissement : on garde la session (les ventes hors connexion
        // attendent ce compte) ; la prochaine demande réessaiera.
        if (axios.isAxiosError(refreshError) && !refreshError.response) {
          return Promise.reject(toAppError(refreshError));
        }
        useAuthStore.getState().clearAuth();

        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(toAppError(error));
  }
);

function unwrapResponse<T>(response: ApiResponse<T>): { data: T; meta: PageMeta } {
  const meta = (response.meta ?? {}) as PageMeta;

  return {
    data: response.data,
    meta: {
      ...meta,
      pageCount: meta.pageCount ?? meta.totalPages,
    },
  };
}

export async function apiGet<T, P extends object = Record<string, unknown>>(
  url: string,
  params?: P
): Promise<{ data: T; meta: PageMeta }> {
  const response = await api.get<ApiResponse<T>>(url, { params: params as Record<string, unknown> | undefined });
  return unwrapResponse(response.data);
}

export async function apiPost<T, B extends object = Record<string, unknown>>(
  url: string,
  body: B,
  params?: Record<string, unknown>
): Promise<{ data: T; meta: PageMeta }> {
  const response = await api.post<ApiResponse<T>>(url, body, { params });
  return unwrapResponse(response.data);
}

export async function apiPatch<T, B extends object = Record<string, unknown>>(
  url: string,
  body: B,
  params?: Record<string, unknown>
): Promise<{ data: T; meta: PageMeta }> {
  const response = await api.patch<ApiResponse<T>>(url, body, { params });
  return unwrapResponse(response.data);
}

export async function apiPut<T, B extends object = Record<string, unknown>>(
  url: string,
  body: B,
  params?: Record<string, unknown>
): Promise<{ data: T; meta: PageMeta }> {
  const response = await api.put<ApiResponse<T>>(url, body, { params });
  return unwrapResponse(response.data);
}

export async function apiDelete<T, B extends object = Record<string, never>>(
  url: string,
  body?: B
): Promise<{ data: T; meta: PageMeta }> {
  const response = await api.delete<ApiResponse<T>>(url, body ? { data: body } : undefined);
  return unwrapResponse(response.data);
}
