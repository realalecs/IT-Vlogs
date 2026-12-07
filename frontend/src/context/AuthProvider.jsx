import { useCallback, useEffect, useMemo, useState } from "react";
import { api, getToken, setToken } from "../api.js";
import { AuthContext } from "./authContext.js";

const USER_KEY = "user";
export const LAST_EMAIL_KEY = "lastEmail";

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }) {
  const [token, setTokenState] = useState(getToken);
  const [user, setUser] = useState(() => (getToken() ? readStoredUser() : null));
  // "ready" = we've confirmed the stored token with the server (or there was none)
  const [ready, setReady] = useState(() => !getToken());

  const saveUser = useCallback((u) => {
    setUser(u);
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u));
    else localStorage.removeItem(USER_KEY);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setTokenState(null);
    saveUser(null);
  }, [saveUser]);

  /** Re-reads the user and their vlogs. Returns {user, vlogs}. */
  const refreshMe = useCallback(async () => {
    const data = await api("/api/users/me");
    saveUser(data.user);
    return data;
  }, [saveUser]);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    refreshMe()
      .catch((e) => {
        if (!cancelled && e.status === 401) logout();
      })
      .finally(() => !cancelled && setReady(true));
    return () => {
      cancelled = true;
    };
    // only on first load; login() sets user directly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(
    async (email, password) => {
      const data = await api("/api/auth/login", { method: "POST", body: { email, password } });
      setToken(data.token);
      setTokenState(data.token);
      saveUser(data.user);
      localStorage.setItem(LAST_EMAIL_KEY, data.user.email);
      setReady(true);
      return data.user;
    },
    [saveUser],
  );

  const register = useCallback(async (fields) => {
    const data = await api("/api/auth/register", { method: "POST", body: fields });
    localStorage.setItem(LAST_EMAIL_KEY, data.user.email);
    return data.user;
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      ready,
      isLoggedIn: Boolean(token && user),
      isAdmin: user?.role === "admin",
      login,
      logout,
      register,
      refreshMe,
      setUser: saveUser,
    }),
    [token, user, ready, login, logout, register, refreshMe, saveUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
