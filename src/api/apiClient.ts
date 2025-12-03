import axios from "axios";

const BASE_URL = "https://x8ki-letl-twmt.n7.xano.io/api:pavZ9hWt"; // Ganti dengan Base URL Xano milik masing-masing

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    console.error("Terjadi kesalahan API. Status:", status);
    return Promise.reject(error);
  }
);