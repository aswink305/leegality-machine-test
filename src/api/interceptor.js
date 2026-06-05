import axios from "axios";

// Base API URL
const BASE_URL = import.meta.env.VITE_API_URL;

// Common Error Handler
const handleErrorResponse = (error) => {
  const statusCode =
    error?.response?.status || error?.message?.split(" ").pop();
  switch (parseInt(statusCode, 10)) {
    case 401:
      localStorage.clear();
      throw error;
    case 404:
    case 400:
      throw error;
    case 405:
      throw new Error("Method is not allowed");
    case 500:
      throw new Error(
        "Server is facing technical difficulties. Please contact the administrator.",
      );
    default:
      throw error;
  }
};

// Create Axios Instances
export const http = axios.create({
  baseURL: BASE_URL,
  headers: { Accept: "application/json" },
});

export const formData_instance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

// Attach Interceptors to Instances
[http, formData_instance].forEach((instance) => {
  // Response Interceptor
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      handleErrorResponse(error);
      return Promise.reject(error);
    },
  );
});
