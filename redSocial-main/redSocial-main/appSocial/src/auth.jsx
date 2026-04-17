const { createContext, useContext, useMemo, useState } = React;

const AUTH_STORAGE_KEY = "redsocial.isAuthenticated";
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(AUTH_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem(AUTH_STORAGE_KEY, "true");
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.setItem(AUTH_STORAGE_KEY, "false");
  };

  const value = useMemo(
    () => ({ isAuthenticated, login, logout }),
    [isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return ctx;
}

window.AppAuth = {
  AuthProvider,
  useAuth,
};
