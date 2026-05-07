import {
  doc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  deleteField,
} from "firebase/firestore";

import { db } from "@/shared/config/firebase";
import { TODO_LISTS_COLLECTION } from "@/shared/config/collections";

export type CollaboratorRole = "admin" | "viewer";

export type Collaborator = {
  uid: string;
  email: string;
  role: CollaboratorRole;
};

type AddCollaboratorPayload = {
  listId: string;
  uid: string;
  email: string;
  role: CollaboratorRole;
};

type RemoveCollaboratorPayload = {
  listId: string;
  uid: string;
};

type UpdateCollaboratorRolePayload = {
  listId: string;
  uid: string;
  email: string;
  role: CollaboratorRole;
};

export async function addCollaborator({
  listId,
  uid,
  email,
  role,
}: AddCollaboratorPayload) {
  const listRef = doc(db, TODO_LISTS_COLLECTION, listId);

  return updateDoc(listRef, {
    [`collaborators.${uid}`]: { email, role },
    collaboratorUids: arrayUnion(uid),
  });
}

export async function removeCollaborator({
  listId,
  uid,
}: RemoveCollaboratorPayload) {
  const listRef = doc(db, TODO_LISTS_COLLECTION, listId);

  return updateDoc(listRef, {
    [`collaborators.${uid}`]: deleteField(),
    collaboratorUids: arrayRemove(uid),
  });
}

export async function updateCollaboratorRole({
  listId,
  uid,
  email,
  role,
}: UpdateCollaboratorRolePayload) {
  const listRef = doc(db, TODO_LISTS_COLLECTION, listId);

  return updateDoc(listRef, {
    [`collaborators.${uid}`]: { email, role },
  });
}
