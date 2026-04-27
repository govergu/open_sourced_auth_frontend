import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL + "/api/v1",
  withCredentials: true,
});

let isRefreshing = false;

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    // 1. Check if the error is 401 AND it's not the refresh request itself
    if (
      error.response?.status === 401 &&
      !isRefreshing &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/auth/refresh") // Prevent loop here
    ) {
      originalRequest._retry = true; // Mark to avoid infinite retries
      isRefreshing = true;

      try {
        await api.get("/auth/refresh");
        isRefreshing = false;
        return api(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
