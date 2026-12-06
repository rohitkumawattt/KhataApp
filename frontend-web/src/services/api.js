import axios from 'axios';

// Production API configuration from environment variable (ensures /api suffix)
const rawUrl = (import.meta.env.VITE_API_URL).trim();
const BASE_URL = rawUrl.endsWith('/api')
  ? rawUrl
  : rawUrl.endsWith('/api/')
    ? rawUrl.slice(0, -1)
    : `${rawUrl.replace(/\/+$/, '')}/api`;

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Attach JWT Bearer token securely for every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('khata_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Shared promise to prevent multiple concurrent token refresh requests
let refreshPromise = null;

// Response Interceptor: Seamless background token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if error is 401 Unauthorized, not already retried, and not an auth endpoint
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/login') &&
      !originalRequest.url?.includes('/auth/register') &&
      !originalRequest.url?.includes('/auth/refresh-token')
    ) {
      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          const storedRefreshToken = localStorage.getItem('khata_refresh_token');
          if (!storedRefreshToken) {
            throw new Error('No refresh token available');
          }

          refreshPromise = axios
            .post(
              `${BASE_URL}/auth/refresh-token`,
              { refreshToken: storedRefreshToken }
            )
            .then((res) => {
              refreshPromise = null;
              const newAccessToken = res.data?.accessToken;
              if (newAccessToken) {
                localStorage.setItem('khata_token', newAccessToken);
              }
              if (res.data?.refreshToken) {
                localStorage.setItem('khata_refresh_token', res.data.refreshToken);
              }
              return newAccessToken;
            })
            .catch((refreshErr) => {
              refreshPromise = null;
              throw refreshErr;
            });
        }

        const newAccessToken = await refreshPromise;

        if (newAccessToken) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        }
      } catch {
        // If refresh token has expired or is invalid, clear session and redirect to login
        localStorage.removeItem('khata_token');
        localStorage.removeItem('khata_refresh_token');
        localStorage.removeItem('khata_user');
        if (window.location.pathname.startsWith('/app')) {
          window.location.href = '/login';
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;
