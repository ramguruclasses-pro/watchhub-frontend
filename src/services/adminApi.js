import axios from "axios";

const adminAPI = axios.create({
  baseURL: "https://watchhub-backend-101.onrender.com/api",
});

adminAPI.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default adminAPI;