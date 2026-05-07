import { useContext } from "react";

import { AuthContext } from "@/shared/lib/auth/authContext";

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
