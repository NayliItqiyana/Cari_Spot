import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("cari_spot_token")) {
      setLoading(false);
      return;
    }

    api.me()
      .then(setUser)
      .catch(() => {
        localStorage.removeItem("cari_spot_token");
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (data) => {
    const result = await api.login(data);
    localStorage.setItem("cari_spot_token", result.token);
    setUser(result.user);
  };

  const register = async (data) => {
    const result = await api.register(data);
    localStorage.setItem("cari_spot_token", result.token);
    setUser(result.user);
  };

  const logout = () => {
    localStorage.removeItem("cari_spot_token");
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
