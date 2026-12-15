import { useEffect, useState } from "react";
import { getCurrentUser, loginUser, registerUser } from "../services/authService";
import { AuthContext } from "./authContextValue";

const TOKEN_KEY = "fiisomone_token";
const USER_KEY = "fiisomone_user";
const ADMIN_TOKEN_KEY = "adminToken";
const ADMIN_FLAG_KEY = "isAdminLoggedIn";

const syncAdminStorage = (nextToken, nextUser) => {
  if (nextToken && nextUser?.role === "admin") {
    localStorage.setItem(ADMIN_TOKEN_KEY, nextToken);
    localStorage.setItem(ADMIN_FLAG_KEY, "true");
  } else {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_FLAG_KEY);
  }
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });
  const [verifiedToken, setVerifiedToken] = useState(null);

  useEffect(() => {
    if (!token) return;

    let active = true;
    getCurrentUser(token)
      .then((res) => {
        if (!active) return;
        setUser(res.data.user);
        localStorage.setItem(USER_KEY, JSON.stringify(res.data.user));
        syncAdminStorage(token, res.data.user);
        setVerifiedToken(token);
      })
      .catch(() => {
        if (!active) return;
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        syncAdminStorage(null, null);
        setToken(null);
        setUser(null);
        setVerifiedToken(null);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const persistSession = (nextToken, nextUser) => {
    localStorage.setItem(TOKEN_KEY, nextToken);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    syncAdminStorage(nextToken, nextUser);
    setToken(nextToken);
    setUser(nextUser);
    setVerifiedToken(nextToken);
  };

  const login = async (credentials) => {
    const res = await loginUser(credentials);
    persistSession(res.data.token, res.data.user);
    return res.data.user;
  };

  const register = async (details) => {
    const res = await registerUser(details);
    persistSession(res.data.token, res.data.user);
    return res.data.user;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    syncAdminStorage(null, null);
    setToken(null);
    setUser(null);
    setVerifiedToken(null);
  };

  const authLoading = Boolean(token) && verifiedToken !== token;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authLoading,
        isAuthenticated: Boolean(user && token),
        isAdmin: user?.role === "admin",
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}