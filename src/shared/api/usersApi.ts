import {
  doc,
  getDocs,
  query,
  setDoc,
  collection,
  where,
  limit,
} from "firebase/firestore";

import { auth, db } from "@/shared/config/firebase";
import { signOut } from "firebase/auth";

const USERS_COLLECTION = "users";

type UserProfile = {
  uid: string;
  email: string;
};

export async function saveUserProfile(user: {
  uid: string;
  email: string | null;
}) {
  if (!user.email) return;

  return setDoc(
    doc(db, USERS_COLLECTION, user.uid),
    {
      uid: user.uid,
      email: user.email,
    },
    { merge: true },
  );
}

export async function getUserByEmail(
  email: string,
): Promise<UserProfile | null> {
  const usersQuery = query(
    collection(db, USERS_COLLECTION),
    where("email", "==", email),
    limit(1),
  );

  const snapshot = await getDocs(usersQuery);

  if (snapshot.empty) {
    return null;
  }

  const data = snapshot.docs[0].data();

  return {
    uid: String(data.uid ?? ""),
    email: String(data.email ?? ""),
  };
}

export function logoutUser() {
  return signOut(auth);
}
