import axios from "axios";
import { API_BASE_URL } from "./config";

const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 50000,
  headers: {
    "Content-Type": "application/json",
  },
});

httpClient.interceptors.request.use((config) => {
  const loginData = sessionStorage.getItem("login");

  if (loginData) {
    const parsed = JSON.parse(loginData);
    if (parsed.accessToken) {
      config.headers.Authorization = `Bearer ${parsed.accessToken}`;
    }
  }

  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const loginData = JSON.parse(sessionStorage.getItem("login"));
      const refreshToken = loginData?.refreshToken;

      if (refreshToken) {
        const response = await axios.post("/refresh", { refreshToken });

        loginData.accessToken = response.data.accessToken;
        loginData.refreshToken = response.data.refreshToken;

        sessionStorage.setItem("login", JSON.stringify(loginData));

        originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;

        return httpClient(originalRequest);
      }
    }

    return Promise.reject(error);
  },
);

export default httpClient;
