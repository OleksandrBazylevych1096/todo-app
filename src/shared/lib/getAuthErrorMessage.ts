import { FirebaseError } from "firebase/app";

const authErrorMessages: Record<string, string> = {
  "auth/email-already-in-use": "A user with this email already exists.",
  "auth/invalid-credential": "Email or password is incorrect.",
  "auth/invalid-email": "Email is invalid.",
  "auth/weak-password": "Password should be at least 6 characters.",
};

export function getAuthErrorMessage(error: unknown) {
  if (error instanceof FirebaseError) {
    return authErrorMessages[error.code] ?? error.message;
  }

  return "Something went wrong. Please try again.";
}
