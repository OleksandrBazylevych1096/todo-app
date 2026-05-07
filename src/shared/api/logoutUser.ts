import { signOut } from "firebase/auth";

import { auth } from "@/shared/config/firebase";

export function logoutUser() {
  return signOut(auth);
}
