import axios from 'axios';

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
)
  .trim()
  .replace(/\/+$/, '');

export const http = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('jm_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const PUBLIC_401_ENDPOINTS = [
  '/auth/login',
  '/auth/register',
  '/auth/logout',
  '/auth/change-password',
  '/auth/reset-password',
];

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const axiosErr = error as {
      response?: { status?: number };
      config?: { url?: string };
    };
    const status = axiosErr?.response?.status;
    const reqUrl = axiosErr?.config?.url || '';
    const isIgnoredAuthEndpoint = PUBLIC_401_ENDPOINTS.some((ep) =>
      reqUrl.includes(ep),
    );
    if (
      status === 401 &&
      !isIgnoredAuthEndpoint &&
      localStorage.getItem('jm_token')
    ) {
      localStorage.removeItem('jm_token');
      window.dispatchEvent(new Event('jm:unauthorized'));
    }
    return Promise.reject(error);
  },
);

export function unwrapData<T>(responseData: { data?: T } | T): T {
  if (
    responseData &&
    typeof responseData === 'object' &&
    'data' in responseData &&
    responseData.data !== undefined
  ) {
    return responseData.data;
  }
  return responseData as T;
}

export function resolveAssetUrl(url?: string | null): string {
  if (!url) {
    return 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=800&q=80';
  }
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${API_BASE_URL}${url.startsWith('/') ? url : `/${url}`}`;
}

export function isNetworkError(err: unknown): boolean {
  return Boolean(
    err && typeof err === 'object' && !('response' in err && (err as { response?: unknown }).response),
  );
}

export function getApiErrorMessage(err: unknown, fallback: string): string {
  if (err && typeof err === 'object' && 'response' in err) {
    const resp = (err as {
      response?: { status?: number; data?: { message?: string | string[] } };
    }).response;
    if (resp?.status === 413) {
      return 'El archivo es demasiado grande. Usa uno de menos de 4 MB.';
    }
    if (resp?.status === 429) {
      return 'Demasiados intentos seguidos. Espera unos minutos y vuelve a probar.';
    }
    // Los 500 llegan con un texto genérico en inglés que no ayuda a nadie.
    if (resp?.status && resp.status >= 500 && resp.status !== 503) return fallback;
    const msg = resp?.data?.message;
    if (Array.isArray(msg)) return msg.join(', ');
    if (typeof msg === 'string' && msg) return msg;
  }
  return fallback;
}
