import { createContext, useContext, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

// ✅ Hardcoded — no env variable needed
const BASE = "https://watchhub-backend-production.up.railway.app/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const register = async (name, email, password) => {
    const res = await axios.post(`${BASE}/auth/register`, { name, email, password });
    setUser(res.data);
    localStorage.setItem("user", JSON.stringify(res.data));
    return res.data;
  };

  const login = async (email, password) => {
    const res = await axios.post(`${BASE}/auth/login`, { email, password });
    setUser(res.data);
    localStorage.setItem("user", JSON.stringify(res.data));
    return res.data;
  };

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