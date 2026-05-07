import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

import { auth } from "@/shared/config/firebase";

export type RegisterUserPayload = {
  name: string;
  email: string;
  password: string;
};

export async function registerUser({
  name,
  email,
  password,
}: RegisterUserPayload) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  await updateProfile(credential.user, {
    displayName: name,
  });

  return credential.user;
}
