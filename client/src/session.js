import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SESSION_EXPIRED, api, hasSession, saveToken } from "./api";

const SessionContext = createContext(null);

export function useSession() {
  return useContext(SessionContext);
}

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(hasSession);

  const openSession = useCallback((session) => {
    saveToken(session.token);
    setUser(session.user);
  }, []);

  const closeSession = useCallback(() => {
    saveToken(null);
    setUser(null);
  }, []);

  const setCoins = useCallback((coins) => {
    setUser((current) => current && { ...current, coins });
  }, []);

  useEffect(() => {
    window.addEventListener(SESSION_EXPIRED, closeSession);
    return () => window.removeEventListener(SESSION_EXPIRED, closeSession);
  }, [closeSession]);

  useEffect(() => {
    if (!hasSession()) return;
    api
      .fetchUser()
      .then(setUser)
      // Only an expired session closes it: a network failure must not sign anyone out.
      .catch((failure) => failure.code !== "sessionExpired" && setError(failure))
      .finally(() => setIsLoading(false));
  }, []);

  const session = useMemo(
    () => ({ user, error, isLoading, openSession, closeSession, setCoins }),
    [user, error, isLoading, openSession, closeSession, setCoins],
  );
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}
