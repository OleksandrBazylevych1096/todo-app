import { useEffect, useMemo, useState, type ReactNode } from "react";
import { onIdTokenChanged, type User } from "firebase/auth";

import { auth } from "@/shared/config/firebase";
import { logoutUser } from "@/shared/api/logoutUser";
import {
  AuthContext,
  type AuthContextValue,
} from "@/shared/lib/auth/authContext";

export const AUTH_TOKEN_STORAGE_KEY = "authToken";

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (!currentUser) {
        setToken(null);
        localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
        setIsLoading(false);
        return;
      }

      const idToken = await currentUser.getIdToken();
      setToken(idToken);
      localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, idToken);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isLoading,
      logout: logoutUser,
    }),
    [user, token, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
