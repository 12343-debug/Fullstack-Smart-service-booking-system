import { createContext, useCallback, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const readStoredAuth = () => ({
  token: localStorage.getItem("token") || "",
  role: (localStorage.getItem("role") || "").trim().toLowerCase(),
});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(readStoredAuth);

  const login = useCallback((token, role) => {
    const normalizedRole = (role || "").toString().trim().toLowerCase();
    localStorage.setItem("token", token);
    localStorage.setItem("role", normalizedRole);
    setAuth({ token, role: normalizedRole });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setAuth({ token: "", role: "" });
  }, []);

  const value = useMemo(
    () => ({
      token: auth.token,
      role: auth.role,
      isAuthenticated: Boolean(auth.token),
      isAdmin: auth.role === "admin",
      login,
      logout,
    }),
    [auth.role, auth.token, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
