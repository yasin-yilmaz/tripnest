import { create } from "axios";

import { getToken, signOut } from "@/auth";

export const apiClient = create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

apiClient.interceptors.request.use(
  (config) => {
    const data = getToken();

    if (data?.access) {
      config.headers.Authorization = data.access;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      signOut();
    }
    return Promise.reject(error);
  },
);
