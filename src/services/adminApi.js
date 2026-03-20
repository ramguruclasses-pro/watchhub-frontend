// src/services/adminApi.js
// Yeh file admin ke liye hai — AdminDashboard, AdminProducts, AdminOrders etc.

import axios from "axios";

const adminAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Har request mein automatically token add hoga
adminAPI.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default adminAPI;