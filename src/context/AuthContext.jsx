import { createContext, useContext, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

const BASE = "https://watchhub-backend-6.onrender.com/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Register
  const register = async (name, email, password) => {
    const res = await axios.post(`${BASE}/auth/register`, { name, email, password });
    setUser(res.data);
    localStorage.setItem("user", JSON.stringify(res.data));
    return res.data;
  };

  // Login
  const login = async (email, password) => {
    console.log("Logging in:", { email, password });
    const res = await axios.post(`${BASE}/auth/login`, { email, password });
    console.log("Login response:", res.data);
    setUser(res.data);
    localStorage.setItem("user", JSON.stringify(res.data));
    return res.data;
  };

  // Logout — fix: navigate to home
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isLoggedIn: !!user,
      isAdmin: user?.isAdmin || false,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}