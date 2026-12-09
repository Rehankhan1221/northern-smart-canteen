
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach the correct authentication token
api.interceptors.request.use(
  (config) => {
    const authRole = config.authRole || "student";

    let token = null;

    if (authRole === "staff") {
      token = localStorage.getItem("staffToken");
    } else if (authRole === "student") {
      token = localStorage.getItem("studentToken");
    }

    delete config.authRole;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
