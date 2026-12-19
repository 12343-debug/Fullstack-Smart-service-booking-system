import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext(null);

const SESSION_EXPIRED_EVENT = "auth:session-expired";

const isTokenExpired = (token) => {
  try {
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")),
    );
    return typeof payload.exp === "number" && payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
};

const clearStoredAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

const readStoredAuth = () => {
  const token = localStorage.getItem("token") || "";
  const role = (localStorage.getItem("role") || "").trim().toLowerCase();

  if (token && isTokenExpired(token)) {
    clearStoredAuth();
    return { token: "", role: "", expiredOnLoad: true };
  }

  return { token, role, expiredOnLoad: false };
};

const notifySessionExpired = () =>
  toast.error("Your session expired. Please sign in again.", { id: "session-expired" });

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(readStoredAuth);

  const login = useCallback((token, role) => {
    const normalizedRole = (role || "").toString().trim().toLowerCase();
    localStorage.setItem("token", token);
    localStorage.setItem("role", normalizedRole);
    setAuth({ token, role: normalizedRole, expiredOnLoad: false });
  }, []);

  const logout = useCallback(() => {
    clearStoredAuth();
    setAuth({ token: "", role: "", expiredOnLoad: false });
  }, []);

  useEffect(() => {
    if (auth.expiredOnLoad) {
      notifySessionExpired();
    }
  }, [auth.expiredOnLoad]);

  // Keep React state in sync when the API rejects the token or another tab signs in/out
  useEffect(() => {
    const handleExpired = () => {
      clearStoredAuth();
      setAuth({ token: "", role: "", expiredOnLoad: false });
      notifySessionExpired();
    };
    const handleStorage = (event) => {
      if (event.key === "token" || event.key === "role" || event.key === null) {
        setAuth(readStoredAuth());
      }
    };

    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
      window.removeEventListener("storage", handleStorage);
    };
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
