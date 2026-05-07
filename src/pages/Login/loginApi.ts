import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "@/shared/config/firebase";

export type LoginUserPayload = {
  email: string;
  password: string;
};

export async function loginUser({ email, password }: LoginUserPayload) {
  const credential = await signInWithEmailAndPassword(auth, email, password);

  return credential.user;
}
